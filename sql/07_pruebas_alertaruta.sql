USE [AlertaRuta];
GO

-- 1. VERIFICACION DE TABLAS (20), FKs (24) Y CONTEO DE FILAS (260)
SELECT
    t.name AS tabla,
    SUM(CASE WHEN p.index_id IN (0, 1) THEN p.rows ELSE 0 END) AS filas
FROM sys.tables AS t
INNER JOIN sys.partitions AS p ON p.object_id = t.object_id
GROUP BY t.name
ORDER BY t.name;

SELECT
    (SELECT COUNT(*) FROM sys.tables)       AS total_tablas,
    (SELECT COUNT(*) FROM sys.foreign_keys) AS total_fks;
GO

-- 2. PRUEBAS DE LAS 5 FUNCIONES
SELECT
    r.rep_codigo,
    dbo.fn_ClasificarFranjaHoraria(r.rep_fecha_hora)  AS franja_horaria,
    dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo)   AS estado_actual,
    dbo.fn_ContarEvidenciasReporte(r.rep_codigo)      AS total_evidencias,
    dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo) AS horas_atencion
FROM dbo.REPORTE AS r
WHERE r.rep_codigo IN (1, 5, 10, 20);

SELECT * FROM dbo.fn_ReportesPorUbicacion(2);
GO

-- 3. PRUEBAS DE SPs CON HAVING + SUBQUERIES + TRY...CATCH
EXEC dbo.sp_ReporteZonasCriticas @min_reportes = 2;
EXEC dbo.sp_ReporteTiposRiesgoRecurrentes @min_casos = 2;

-- Error controlado esperado (50001)
BEGIN TRY
    EXEC dbo.sp_ReporteZonasCriticas @min_reportes = 0;
END TRY
BEGIN CATCH
    PRINT '[PASS] Error esperado capturado (' + CAST(ERROR_NUMBER() AS VARCHAR(10)) + '): ' + ERROR_MESSAGE();
END CATCH;
GO

-- 4. PRUEBAS DE SPs CON CURSOR + IF-ELSE + TRY...CATCH
EXEC dbo.sp_ReporteRiesgoUbicacionesCursor @inst_codigo = NULL;
EXEC dbo.sp_ReporteSLAReportesAbiertosCursor @horas_limite = 72;

-- Error controlado esperado (50003)
BEGIN TRY
    EXEC dbo.sp_ReporteRiesgoUbicacionesCursor @inst_codigo = 999;
END TRY
BEGIN CATCH
    PRINT '[PASS] Error esperado capturado (' + CAST(ERROR_NUMBER() AS VARCHAR(10)) + '): ' + ERROR_MESSAGE();
END CATCH;
GO

-- 5. PRUEBA DE FLUJO TRANSACCIONAL Y TRIGGERS DE CONTROL (CON ROLLBACK)
BEGIN TRANSACTION;

    DECLARE @nuevo_id INT;

    EXEC dbo.sp_RegistrarReporte
        @usu_codigo          = 1,
        @tip_codigo          = 1,
        @ubi_codigo          = 2,
        @rep_descripcion     = 'Prueba: luminaria apagada frente al paradero.',
        @rep_codigo_generado = @nuevo_id OUTPUT;

    EXEC dbo.sp_ActualizarSeguimientoReporte
        @rep_codigo      = @nuevo_id,
        @usu_responsable = 9,
        @est_codigo      = 2,
        @seg_observacion = 'Verificacion en campo en curso.';

    SELECT rep_codigo, not_titulo, not_mensaje
    FROM dbo.NOTIFICACION
    WHERE rep_codigo = @nuevo_id;

    DELETE FROM dbo.REPORTE WHERE rep_codigo = @nuevo_id;

    SELECT rep_codigo, rep_activo
    FROM dbo.REPORTE
    WHERE rep_codigo = @nuevo_id;

ROLLBACK TRANSACTION;
PRINT 'Prueba de flujo y triggers positivos revertida limpiamente.';
GO

-- 6. PRUEBA NEGATIVA DE TRIGGER DE CONTROL (Estudiante no puede registrar ACCION_REALIZADA)
BEGIN TRY
    INSERT INTO dbo.ACCION_REALIZADA (rep_codigo, usu_codigo, tac_codigo, ent_codigo, acc_descripcion, acc_fecha_hora, acc_resultado)
    VALUES (10, 1, 1, NULL, 'Intento no autorizado de estudiante.', GETDATE(), 'Debe rechazarse');
END TRY
BEGIN CATCH
    PRINT 'Trigger bloqueo correctamente (' + CAST(ERROR_NUMBER() AS VARCHAR(10)) + '): ' + ERROR_MESSAGE();
END CATCH;
GO

PRINT N'=== FIN DE PRUEBAS INTEGRALES ALERTERUTA ===';
GO
