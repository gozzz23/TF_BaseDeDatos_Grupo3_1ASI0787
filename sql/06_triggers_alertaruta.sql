USE [AlertaRuta];
GO

-- TRIGGER 1 (CONTROL): Impide borrado fisico en REPORTE y aplica baja logica (rep_activo = 0)
CREATE OR ALTER TRIGGER dbo.trg_Control_BajaLogica_Reporte
ON dbo.REPORTE
INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE r
    SET r.rep_activo = 0
    FROM dbo.REPORTE AS r
    INNER JOIN deleted AS d ON d.rep_codigo = r.rep_codigo;
END;
GO

-- TRIGGER 2 (CONTROL): Valida reporte/estado activo en SEGUIMIENTO y notifica cambios al estudiante
CREATE OR ALTER TRIGGER dbo.trg_Control_Seguimiento_ValidacionYNotificacion
ON dbo.SEGUIMIENTO
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (
        SELECT 1
        FROM inserted AS i
        INNER JOIN dbo.REPORTE AS r ON r.rep_codigo = i.rep_codigo
        WHERE r.rep_activo = 0
    )
    BEGIN
        ROLLBACK TRANSACTION;
        THROW 51001, 'No se puede registrar seguimiento sobre un reporte inactivo.', 1;
    END;

    IF EXISTS (
        SELECT 1
        FROM inserted AS i
        INNER JOIN dbo.ESTADO_REPORTE AS er ON er.est_codigo = i.est_codigo
        WHERE er.est_activo = 0
    )
    BEGIN
        ROLLBACK TRANSACTION;
        THROW 51002, 'El estado de reporte seleccionado se encuentra inactivo.', 1;
    END;

    -- Genera notificacion automatica al autor del reporte cuando avanza de estado (est_orden > 1)
    INSERT INTO dbo.NOTIFICACION (usu_codigo, rep_codigo, tno_codigo, not_titulo, not_mensaje, not_fecha_hora, not_leida)
    SELECT
        r.usu_codigo,
        i.rep_codigo,
        CASE WHEN er.est_nombre = 'Cerrado' THEN 4 ELSE 2 END,
        'Reporte #' + CAST(i.rep_codigo AS VARCHAR(15)) + ': ' + er.est_nombre,
        LEFT('Tu reporte paso al estado ' + er.est_nombre + '. ' + ISNULL(i.seg_observacion, ''), 300),
        i.seg_fecha_hora,
        0
    FROM inserted AS i
    INNER JOIN dbo.REPORTE AS r         ON r.rep_codigo  = i.rep_codigo
    INNER JOIN dbo.ESTADO_REPORTE AS er ON er.est_codigo = i.est_codigo
    WHERE er.est_orden > 1;
END;
GO

-- TRIGGER 3 (CONTROL): Impide que un usuario con rol Estudiante registre una ACCION_REALIZADA
CREATE OR ALTER TRIGGER dbo.trg_Control_AccionRealizada_Rol
ON dbo.ACCION_REALIZADA
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (
        SELECT 1
        FROM inserted AS i
        INNER JOIN dbo.USUARIO AS u ON u.usu_codigo = i.usu_codigo
        INNER JOIN dbo.ROL AS rl    ON rl.rol_codigo = u.rol_codigo
        WHERE rl.rol_nombre = 'Estudiante'
           OR u.usu_estado <> 'Activo'
    )
    BEGIN
        ROLLBACK TRANSACTION;
        THROW 51011, 'Solo personal de seguridad, coordinadores o administradores activos pueden registrar acciones.', 1;
    END;
END;
GO

PRINT N'=== 3 Triggers de control creados correctamente ===';
GO
