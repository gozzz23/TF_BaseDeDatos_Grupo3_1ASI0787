
USE [AlertaRuta];
GO

-- FUNCION 1 (Escalar): Devuelve el nombre del estado mas reciente de un reporte
CREATE OR ALTER FUNCTION dbo.fn_ObtenerEstadoActualReporte (@rep_codigo INT)
RETURNS VARCHAR(50)
AS
BEGIN
    DECLARE @estado VARCHAR(50);

    SELECT TOP (1) @estado = er.est_nombre
    FROM dbo.SEGUIMIENTO AS s
    INNER JOIN dbo.ESTADO_REPORTE AS er ON er.est_codigo = s.est_codigo
    WHERE s.rep_codigo = @rep_codigo
    ORDER BY s.seg_fecha_hora DESC, s.seg_codigo DESC;

    RETURN ISNULL(@estado, 'Sin seguimiento');
END;
GO

-- FUNCION 2 (Escalar): Calcula las horas transcurridas desde el reporte hasta su cierre (o fecha actual)
CREATE OR ALTER FUNCTION dbo.fn_CalcularHorasAtencionReporte (@rep_codigo INT)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @inicio DATETIME;
    DECLARE @fin    DATETIME;

    SELECT @inicio = rep_fecha_hora
    FROM dbo.REPORTE
    WHERE rep_codigo = @rep_codigo;

    IF @inicio IS NULL
        RETURN NULL;

    SELECT TOP (1) @fin = s.seg_fecha_hora
    FROM dbo.SEGUIMIENTO AS s
    INNER JOIN dbo.ESTADO_REPORTE AS er ON er.est_codigo = s.est_codigo
    WHERE s.rep_codigo = @rep_codigo AND er.est_nombre = 'Cerrado'
    ORDER BY s.seg_fecha_hora DESC, s.seg_codigo DESC;

    SET @fin = ISNULL(@fin, GETDATE());

    RETURN CAST(DATEDIFF(MINUTE, @inicio, @fin) AS DECIMAL(10,2)) / 60.00;
END;
GO

-- FUNCION 3 (Escalar): Clasifica una fecha/hora en Madrugada, Manana, Tarde o Noche
CREATE OR ALTER FUNCTION dbo.fn_ClasificarFranjaHoraria (@fecha_hora DATETIME)
RETURNS VARCHAR(30)
AS
BEGIN
    DECLARE @hora INT = DATEPART(HOUR, @fecha_hora);

    RETURN CASE
        WHEN @hora BETWEEN 0  AND 5  THEN 'Madrugada (00:00-05:59)'
        WHEN @hora BETWEEN 6  AND 11 THEN 'Manana (06:00-11:59)'
        WHEN @hora BETWEEN 12 AND 17 THEN 'Tarde (12:00-17:59)'
        ELSE                              'Noche (18:00-23:59)'
    END;
END;
GO

-- FUNCION 4 (Escalar): Devuelve la cantidad de evidencias adjuntas a un reporte
CREATE OR ALTER FUNCTION dbo.fn_ContarEvidenciasReporte (@rep_codigo INT)
RETURNS INT
AS
BEGIN
    DECLARE @total INT;

    SELECT @total = COUNT(*)
    FROM dbo.EVIDENCIA
    WHERE rep_codigo = @rep_codigo;

    RETURN ISNULL(@total, 0);
END;
GO

-- FUNCION 5 (Tabla en linea): Devuelve los reportes activos de una ubicacion con su estado actual
CREATE OR ALTER FUNCTION dbo.fn_ReportesPorUbicacion (@ubi_codigo INT)
RETURNS TABLE
AS
RETURN (
    SELECT
        r.rep_codigo,
        r.rep_fecha_hora,
        dbo.fn_ClasificarFranjaHoraria(r.rep_fecha_hora)  AS franja_horaria,
        tr.tip_nombre                                     AS tipo_riesgo,
        u.usu_nombres + ' ' + u.usu_apellidos             AS reportado_por,
        dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo)   AS estado_actual,
        dbo.fn_ContarEvidenciasReporte(r.rep_codigo)      AS total_evidencias,
        dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo) AS horas_atencion
    FROM dbo.REPORTE AS r
    INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
    INNER JOIN dbo.USUARIO AS u      ON u.usu_codigo  = r.usu_codigo
    WHERE r.ubi_codigo = @ubi_codigo
      AND r.rep_activo = 1
);
GO

PRINT N'=== 5 funciones T-SQL creadas correctamente ===';
GO
