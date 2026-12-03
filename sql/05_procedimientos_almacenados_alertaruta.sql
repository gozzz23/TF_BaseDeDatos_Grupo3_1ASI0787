USE [AlertaRuta];
GO

/* ============================================================================
   1. SP DE REPORTE CON HAVING, SUBQUERIES Y TRY...CATCH 
   ============================================================================ */

-- SP 1: Ubicaciones con >= @min_reportes, ultimo puntaje IA y comparacion con la media global
CREATE OR ALTER PROCEDURE dbo.sp_ReporteZonasCriticas
    @min_reportes INT = 2
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        IF @min_reportes IS NULL OR @min_reportes < 1
            THROW 50001, 'El parametro @min_reportes debe ser mayor o igual a 1.', 1;

        SELECT
            i.inst_nombre       AS institucion,
            d.dis_nombre        AS distrito,
            ub.ubi_direccion    AS punto_inseguro,
            COUNT(r.rep_codigo) AS total_reportes,
            (
                SELECT TOP (1) ev.eva_puntaje
                FROM dbo.EVALUACION_RIESGO AS ev
                WHERE ev.ubi_codigo = ub.ubi_codigo
                ORDER BY ev.eva_fecha_hora DESC
            ) AS ultimo_puntaje_ia,
            CASE
                WHEN COUNT(r.rep_codigo) > (
                    SELECT AVG(CAST(conteo AS DECIMAL(10,2)))
                    FROM (
                        SELECT COUNT(*) AS conteo
                        FROM dbo.REPORTE
                        WHERE rep_activo = 1
                        GROUP BY ubi_codigo
                    ) AS sub_media
                ) THEN 'Encima del promedio'
                ELSE 'Dentro del promedio'
            END AS comparativa_media
        FROM dbo.UBICACION AS ub
        INNER JOIN dbo.INSTITUCION AS i ON i.inst_codigo = ub.inst_codigo
        INNER JOIN dbo.DISTRITO AS d    ON d.dis_codigo  = ub.dis_codigo
        INNER JOIN dbo.REPORTE AS r     ON r.ubi_codigo  = ub.ubi_codigo AND r.rep_activo = 1
        GROUP BY i.inst_nombre, d.dis_nombre, ub.ubi_codigo, ub.ubi_direccion
        HAVING COUNT(r.rep_codigo) >= @min_reportes
        ORDER BY total_reportes DESC;
    END TRY
    BEGIN CATCH
        PRINT 'Error en sp_ReporteZonasCriticas: ' + ERROR_MESSAGE();
        THROW;
    END CATCH;
END;
GO

-- SP 2: Tipos de riesgo con >= @min_casos, casos con evidencia (subquery) y horas promedio
CREATE OR ALTER PROCEDURE dbo.sp_ReporteTiposRiesgoRecurrentes
    @min_casos INT = 2
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        IF @min_casos IS NULL OR @min_casos < 1
            THROW 50002, 'El parametro @min_casos debe ser mayor o igual a 1.', 1;

        SELECT
            tr.tip_nombre       AS tipo_riesgo,
            COUNT(r.rep_codigo) AS total_reportes,
            (
                SELECT COUNT(DISTINCT e.rep_codigo)
                FROM dbo.EVIDENCIA AS e
                INNER JOIN dbo.REPORTE AS r2 ON r2.rep_codigo = e.rep_codigo
                WHERE r2.tip_codigo = tr.tip_codigo
                  AND r2.rep_activo = 1
            ) AS con_evidencia,
            CAST(AVG(dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo)) AS DECIMAL(10,2)) AS horas_promedio
        FROM dbo.TIPO_RIESGO AS tr
        INNER JOIN dbo.REPORTE AS r ON r.tip_codigo = tr.tip_codigo AND r.rep_activo = 1
        GROUP BY tr.tip_codigo, tr.tip_nombre
        HAVING COUNT(r.rep_codigo) >= @min_casos
        ORDER BY total_reportes DESC;
    END TRY
    BEGIN CATCH
        PRINT 'Error en sp_ReporteTiposRiesgoRecurrentes: ' + ERROR_MESSAGE();
        THROW;
    END CATCH;
END;
GO

/* ============================================================================
   2. SP DE REPORTE CON CURSOR, IF-ELSE Y TRY...CATCH 
   ============================================================================ */

-- SP 3: Recorre las ubicaciones con CURSOR y clasifica su nivel de alerta usando IF-ELSE
CREATE OR ALTER PROCEDURE dbo.sp_ReporteRiesgoUbicacionesCursor
    @inst_codigo INT = NULL
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @ubicacion VARCHAR(150);
    DECLARE @institucion VARCHAR(100);
    DECLARE @total_rep INT;
    DECLARE @alerta VARCHAR(35);

    BEGIN TRY
        IF @inst_codigo IS NOT NULL
           AND NOT EXISTS (SELECT 1 FROM dbo.INSTITUCION WHERE inst_codigo = @inst_codigo)
            THROW 50003, 'La institucion indicada no existe.', 1;

        DECLARE cur_ubicaciones CURSOR LOCAL FAST_FORWARD FOR
            SELECT
                i.inst_nombre,
                ub.ubi_direccion,
                COUNT(r.rep_codigo) AS total_rep
            FROM dbo.UBICACION AS ub
            INNER JOIN dbo.INSTITUCION AS i ON i.inst_codigo = ub.inst_codigo
            LEFT JOIN dbo.REPORTE AS r      ON r.ubi_codigo  = ub.ubi_codigo AND r.rep_activo = 1
            WHERE (@inst_codigo IS NULL OR ub.inst_codigo = @inst_codigo)
            GROUP BY i.inst_nombre, ub.ubi_direccion
            ORDER BY total_rep DESC;

        OPEN cur_ubicaciones;
        FETCH NEXT FROM cur_ubicaciones INTO @institucion, @ubicacion, @total_rep;

        PRINT '=== REPORTE DE ALERTA POR UBICACION (CURSOR + IF-ELSE) ===';

        WHILE @@FETCH_STATUS = 0
        BEGIN
            IF @total_rep >= 4
                SET @alerta = 'CRITICO - INTERVENCION INMEDIATA';
            ELSE IF @total_rep >= 2
                SET @alerta = 'ALTO - REFORZAR PATRULLAJE';
            ELSE IF @total_rep = 1
                SET @alerta = 'MODERADO - MONITOREO';
            ELSE
                SET @alerta = 'BAJO - CONTROLADO';

            PRINT '[' + @alerta + '] ' + @institucion + ' | ' + @ubicacion
                + ' | Reportes: ' + CAST(@total_rep AS VARCHAR(10));

            FETCH NEXT FROM cur_ubicaciones INTO @institucion, @ubicacion, @total_rep;
        END;

        CLOSE cur_ubicaciones;
        DEALLOCATE cur_ubicaciones;
    END TRY
    BEGIN CATCH
        IF CURSOR_STATUS('local', 'cur_ubicaciones') >= 0
        BEGIN
            CLOSE cur_ubicaciones;
            DEALLOCATE cur_ubicaciones;
        END;
        PRINT 'Error en sp_ReporteRiesgoUbicacionesCursor: ' + ERROR_MESSAGE();
        THROW;
    END CATCH;
END;
GO

-- SP 4: Recorre los reportes abiertos con CURSOR y evalua el SLA (72h) con IF-ELSE
CREATE OR ALTER PROCEDURE dbo.sp_ReporteSLAReportesAbiertosCursor
    @horas_limite INT = 72
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @rep_codigo INT;
    DECLARE @ubicacion  VARCHAR(150);
    DECLARE @horas      DECIMAL(10,2);
    DECLARE @estado_sla VARCHAR(30);

    BEGIN TRY
        IF @horas_limite IS NULL OR @horas_limite <= 0
            THROW 50004, 'El parametro @horas_limite debe ser mayor a 0.', 1;

        DECLARE cur_sla CURSOR LOCAL FAST_FORWARD FOR
            SELECT
                r.rep_codigo,
                ub.ubi_direccion,
                dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo) AS horas
            FROM dbo.REPORTE AS r
            INNER JOIN dbo.UBICACION AS ub ON ub.ubi_codigo = r.ubi_codigo
            WHERE r.rep_activo = 1
              AND dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) <> 'Cerrado'
            ORDER BY horas DESC;

        OPEN cur_sla;
        FETCH NEXT FROM cur_sla INTO @rep_codigo, @ubicacion, @horas;

        PRINT '=== REPORTE DE SLA PARA REPORTES ABIERTOS (CURSOR + IF-ELSE) ===';

        WHILE @@FETCH_STATUS = 0
        BEGIN
            IF @horas > @horas_limite
                SET @estado_sla = 'VENCIDO - ESCALAR';
            ELSE IF @horas > (@horas_limite * 0.66)
                SET @estado_sla = 'POR VENCER';
            ELSE
                SET @estado_sla = 'EN PLAZO';

            PRINT 'Reporte #' + CAST(@rep_codigo AS VARCHAR(10))
                + ' | ' + @ubicacion
                + ' | ' + CAST(@horas AS VARCHAR(15)) + 'h'
                + ' -> ' + @estado_sla;

            FETCH NEXT FROM cur_sla INTO @rep_codigo, @ubicacion, @horas;
        END;

        CLOSE cur_sla;
        DEALLOCATE cur_sla;
    END TRY
    BEGIN CATCH
        IF CURSOR_STATUS('local', 'cur_sla') >= 0
        BEGIN
            CLOSE cur_sla;
            DEALLOCATE cur_sla;
        END;
        PRINT 'Error en sp_ReporteSLAReportesAbiertosCursor: ' + ERROR_MESSAGE();
        THROW;
    END CATCH;
END;
GO

/* ============================================================================
   3. SPs OPERATIVOS TRANSACCIONALES (BEGIN TRANSACTION + TRY...CATCH)
   ============================================================================ */

-- SP 5: Registra un reporte y su seguimiento inicial ('Registrado') de forma atomica
CREATE OR ALTER PROCEDURE dbo.sp_RegistrarReporte
    @usu_codigo          INT,
    @tip_codigo          INT,
    @ubi_codigo          INT,
    @rep_descripcion     VARCHAR(500),
    @rep_codigo_generado INT = NULL OUTPUT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        IF NOT EXISTS (SELECT 1 FROM dbo.USUARIO WHERE usu_codigo = @usu_codigo AND usu_estado = 'Activo')
            THROW 50010, 'El usuario no existe o no esta Activo.', 1;

        BEGIN TRANSACTION;

            INSERT INTO dbo.REPORTE (usu_codigo, tip_codigo, ubi_codigo, rep_descripcion, rep_fecha_hora, rep_activo)
            VALUES (@usu_codigo, @tip_codigo, @ubi_codigo, @rep_descripcion, GETDATE(), 1);

            SET @rep_codigo_generado = CAST(SCOPE_IDENTITY() AS INT);

            INSERT INTO dbo.SEGUIMIENTO (rep_codigo, usu_codigo, est_codigo, seg_fecha_hora, seg_observacion)
            VALUES (@rep_codigo_generado, @usu_codigo, 1, GETDATE(), 'Reporte registrado en AlertaRuta.');

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
GO

-- SP 6: Registra un nuevo seguimiento de estado para un reporte
CREATE OR ALTER PROCEDURE dbo.sp_ActualizarSeguimientoReporte
    @rep_codigo      INT,
    @usu_responsable INT,
    @est_codigo      INT,
    @seg_observacion VARCHAR(500)
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        IF NOT EXISTS (SELECT 1 FROM dbo.REPORTE WHERE rep_codigo = @rep_codigo AND rep_activo = 1)
            THROW 50020, 'El reporte no existe o esta inactivo.', 1;

        BEGIN TRANSACTION;

            INSERT INTO dbo.SEGUIMIENTO (rep_codigo, usu_codigo, est_codigo, seg_fecha_hora, seg_observacion)
            VALUES (@rep_codigo, @usu_responsable, @est_codigo, GETDATE(), @seg_observacion);

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
GO

PRINT N'=== 6 Procedimientos Almacenados creados correctamente ===';
GO
