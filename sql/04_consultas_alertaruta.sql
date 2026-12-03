
USE [AlertaRuta];
GO



-- CONSULTA 01: Listado de reportes activos que aun no han sido cerrados
SELECT
    r.rep_codigo,
    i.inst_nombre                                   AS institucion,
    ub.ubi_direccion                                AS ubicacion,
    tr.tip_nombre                                   AS tipo_riesgo,
    r.rep_fecha_hora,
    dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) AS estado_actual
FROM dbo.REPORTE AS r
INNER JOIN dbo.UBICACION AS ub   ON ub.ubi_codigo = r.ubi_codigo
INNER JOIN dbo.INSTITUCION AS i  ON i.inst_codigo = ub.inst_codigo
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
WHERE r.rep_activo = 1
  AND dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) <> 'Cerrado'
ORDER BY r.rep_fecha_hora ASC;
GO

-- CONSULTA 02: Historial cronologico de seguimientos por reporte y responsable
SELECT
    s.rep_codigo,
    er.est_orden,
    er.est_nombre                         AS estado,
    s.seg_fecha_hora,
    u.usu_nombres + ' ' + u.usu_apellidos AS responsable,
    s.seg_observacion
FROM dbo.SEGUIMIENTO AS s
INNER JOIN dbo.ESTADO_REPORTE AS er ON er.est_codigo = s.est_codigo
INNER JOIN dbo.USUARIO AS u         ON u.usu_codigo  = s.usu_codigo
ORDER BY s.rep_codigo ASC, s.seg_fecha_hora ASC;
GO

-- CONSULTA 03: Cantidad de reportes activos agrupados por estado actual
SELECT
    dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) AS estado_actual,
    COUNT(*)                                        AS total_reportes
FROM dbo.REPORTE AS r
WHERE r.rep_activo = 1
GROUP BY dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo)
ORDER BY total_reportes DESC;
GO

-- CONSULTA 04: Ubicaciones recurrentes con 2 o mas reportes activos
SELECT
    i.inst_nombre       AS institucion,
    d.dis_nombre        AS distrito,
    ub.ubi_direccion    AS punto_inseguro,
    COUNT(r.rep_codigo) AS total_reportes
FROM dbo.UBICACION AS ub
INNER JOIN dbo.INSTITUCION AS i ON i.inst_codigo = ub.inst_codigo
INNER JOIN dbo.DISTRITO AS d    ON d.dis_codigo  = ub.dis_codigo
INNER JOIN dbo.REPORTE AS r     ON r.ubi_codigo  = ub.ubi_codigo AND r.rep_activo = 1
GROUP BY i.inst_nombre, d.dis_nombre, ub.ubi_direccion
HAVING COUNT(r.rep_codigo) >= 2
ORDER BY total_reportes DESC;
GO

-- CONSULTA 05: Reportes activos que no tienen ninguna evidencia adjunta
SELECT
    r.rep_codigo,
    ub.ubi_direccion                      AS ubicacion,
    tr.tip_nombre                         AS tipo_riesgo,
    r.rep_fecha_hora,
    u.usu_nombres + ' ' + u.usu_apellidos AS estudiante
FROM dbo.REPORTE AS r
INNER JOIN dbo.UBICACION AS ub   ON ub.ubi_codigo = r.ubi_codigo
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
INNER JOIN dbo.USUARIO AS u      ON u.usu_codigo  = r.usu_codigo
WHERE r.rep_activo = 1
  AND dbo.fn_ContarEvidenciasReporte(r.rep_codigo) = 0
ORDER BY r.rep_fecha_hora DESC;
GO

-- CONSULTA 06: Cantidad de evidencias registradas por tipo de archivo y tipo de riesgo
SELECT
    tr.tip_nombre       AS tipo_riesgo,
    te.tev_nombre       AS tipo_evidencia,
    COUNT(e.evi_codigo) AS total_evidencias
FROM dbo.EVIDENCIA AS e
INNER JOIN dbo.TIPO_EVIDENCIA AS te ON te.tev_codigo = e.tev_codigo
INNER JOIN dbo.REPORTE AS r         ON r.rep_codigo  = e.rep_codigo
INNER JOIN dbo.TIPO_RIESGO AS tr    ON tr.tip_codigo = r.tip_codigo
GROUP BY tr.tip_nombre, te.tev_nombre
ORDER BY total_evidencias DESC;
GO
-- CONSULTA 07: Cantidad de reportes por franja horaria y tipo de riesgo
SELECT
    dbo.fn_ClasificarFranjaHoraria(r.rep_fecha_hora) AS franja_horaria,
    tr.tip_nombre                                    AS tipo_riesgo,
    COUNT(r.rep_codigo)                              AS total_reportes
FROM dbo.REPORTE AS r
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
WHERE r.rep_activo = 1
GROUP BY dbo.fn_ClasificarFranjaHoraria(r.rep_fecha_hora), tr.tip_nombre
ORDER BY franja_horaria ASC, total_reportes DESC;
GO

-- CONSULTA 08: Reportes por mes e institucion educativa
SELECT
    YEAR(r.rep_fecha_hora)  AS anio,
    MONTH(r.rep_fecha_hora) AS mes,
    i.inst_nombre           AS institucion,
    COUNT(r.rep_codigo)     AS total_reportes
FROM dbo.REPORTE AS r
INNER JOIN dbo.UBICACION AS ub  ON ub.ubi_codigo = r.ubi_codigo
INNER JOIN dbo.INSTITUCION AS i ON i.inst_codigo = ub.inst_codigo
WHERE r.rep_activo = 1
GROUP BY YEAR(r.rep_fecha_hora), MONTH(r.rep_fecha_hora), i.inst_nombre
ORDER BY anio ASC, mes ASC, total_reportes DESC;
GO

-- CONSULTA 09: Ubicaciones donde se repite el mismo tipo de riesgo
SELECT
    ub.ubi_direccion      AS ubicacion,
    tr.tip_nombre         AS tipo_riesgo,
    COUNT(r.rep_codigo)   AS veces_reportado,
    MIN(r.rep_fecha_hora) AS primer_reporte,
    MAX(r.rep_fecha_hora) AS ultimo_reporte
FROM dbo.REPORTE AS r
INNER JOIN dbo.UBICACION AS ub   ON ub.ubi_codigo = r.ubi_codigo
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
WHERE r.rep_activo = 1
GROUP BY ub.ubi_direccion, tr.tip_nombre
HAVING COUNT(r.rep_codigo) >= 2
ORDER BY veces_reportado DESC;
GO

-- CONSULTA 10: Evaluaciones de riesgo de nivel Alto o Critico ordenadas por puntaje
SELECT
    i.inst_nombre       AS institucion,
    ub.ubi_direccion    AS ubicacion,
    nr.niv_nombre       AS nivel_riesgo,
    m.mia_nombre        AS modelo_ia,
    ev.eva_puntaje,
    ev.eva_fecha_hora
FROM dbo.EVALUACION_RIESGO AS ev
INNER JOIN dbo.UBICACION AS ub    ON ub.ubi_codigo = ev.ubi_codigo
INNER JOIN dbo.INSTITUCION AS i   ON i.inst_codigo = ub.inst_codigo
INNER JOIN dbo.NIVEL_RIESGO AS nr ON nr.niv_codigo = ev.niv_codigo
INNER JOIN dbo.MODELO_IA AS m     ON m.mia_codigo  = ev.mia_codigo
WHERE nr.niv_nombre IN ('Alto', 'Critico')
ORDER BY ev.eva_puntaje DESC;
GO

-- CONSULTA 11: Ubicaciones evaluadas mas de una vez con su puntaje minimo y maximo
SELECT
    ub.ubi_direccion                          AS ubicacion,
    COUNT(ev.eva_codigo)                      AS total_evaluaciones,
    MIN(ev.eva_puntaje)                       AS puntaje_minimo,
    MAX(ev.eva_puntaje)                       AS puntaje_maximo,
    CAST(AVG(ev.eva_puntaje) AS DECIMAL(5,2)) AS puntaje_promedio
FROM dbo.EVALUACION_RIESGO AS ev
INNER JOIN dbo.UBICACION AS ub ON ub.ubi_codigo = ev.ubi_codigo
GROUP BY ub.ubi_direccion
HAVING COUNT(ev.eva_codigo) > 1
ORDER BY puntaje_maximo DESC;
GO

-- CONSULTA 12: Cantidad de evaluaciones y puntaje promedio por modelo de IA
SELECT
    m.mia_nombre                              AS modelo_ia,
    m.mia_version                             AS version,
    COUNT(ev.eva_codigo)                      AS total_evaluaciones,
    CAST(AVG(ev.eva_puntaje) AS DECIMAL(5,2)) AS puntaje_promedio,
    MAX(ev.eva_puntaje)                       AS puntaje_maximo
FROM dbo.MODELO_IA AS m
LEFT JOIN dbo.EVALUACION_RIESGO AS ev ON ev.mia_codigo = m.mia_codigo
WHERE m.mia_estado = 1
GROUP BY m.mia_nombre, m.mia_version
ORDER BY total_evaluaciones DESC;
GO

-- CONSULTA 13: Acciones coordinadas con cada entidad externa
SELECT
    ee.ent_nombre       AS entidad_externa,
    ee.ent_tipo         AS tipo_entidad,
    COUNT(a.acc_codigo) AS total_acciones
FROM dbo.ENTIDAD_EXTERNA AS ee
INNER JOIN dbo.ACCION_REALIZADA AS a ON a.ent_codigo = ee.ent_codigo
GROUP BY ee.ent_nombre, ee.ent_tipo
ORDER BY total_acciones DESC;
GO

-- CONSULTA 14: Frecuencia de tipos de accion (internas vs con entidad externa)
SELECT
    ta.tac_nombre                                             AS tipo_accion,
    COUNT(a.acc_codigo)                                       AS total_acciones,
    SUM(CASE WHEN a.ent_codigo IS NULL     THEN 1 ELSE 0 END) AS internas,
    SUM(CASE WHEN a.ent_codigo IS NOT NULL THEN 1 ELSE 0 END) AS con_entidad_externa
FROM dbo.TIPO_ACCION AS ta
LEFT JOIN dbo.ACCION_REALIZADA AS a ON a.tac_codigo = ta.tac_codigo
GROUP BY ta.tac_nombre
ORDER BY total_acciones DESC;
GO

-- CONSULTA 15: Reportes abiertos que todavia no tienen acciones registradas
SELECT
    r.rep_codigo,
    ub.ubi_direccion                                AS ubicacion,
    tr.tip_nombre                                   AS tipo_riesgo,
    r.rep_fecha_hora,
    dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) AS estado_actual
FROM dbo.REPORTE AS r
INNER JOIN dbo.UBICACION AS ub   ON ub.ubi_codigo = r.ubi_codigo
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
WHERE r.rep_activo = 1
  AND dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) <> 'Cerrado'
  AND NOT EXISTS (
      SELECT 1
      FROM dbo.ACCION_REALIZADA AS a
      WHERE a.rep_codigo = r.rep_codigo
  )
ORDER BY r.rep_fecha_hora ASC;
GO

-- CONSULTA 16: Resumen de reportes totales, cerrados y abiertos por institucion
SELECT
    i.inst_nombre       AS institucion,
    ti.tin_nombre       AS tipo_institucion,
    d.dis_nombre        AS distrito,
    COUNT(r.rep_codigo) AS total_reportes,
    SUM(CASE WHEN dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) = 'Cerrado'  THEN 1 ELSE 0 END) AS cerrados,
    SUM(CASE WHEN dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) <> 'Cerrado' THEN 1 ELSE 0 END) AS abiertos
FROM dbo.INSTITUCION AS i
INNER JOIN dbo.TIPO_INSTITUCION AS ti ON ti.tin_codigo = i.tin_codigo
INNER JOIN dbo.DISTRITO AS d          ON d.dis_codigo  = i.dis_codigo
LEFT JOIN dbo.UBICACION AS ub         ON ub.inst_codigo = i.inst_codigo
LEFT JOIN dbo.REPORTE AS r            ON r.ubi_codigo   = ub.ubi_codigo AND r.rep_activo = 1
GROUP BY i.inst_nombre, ti.tin_nombre, d.dis_nombre
ORDER BY total_reportes DESC;
GO

-- CONSULTA 17: Total de ubicaciones y reportes por distrito
SELECT
    d.dis_nombre                  AS distrito,
    COUNT(DISTINCT ub.ubi_codigo) AS puntos_reportados,
    COUNT(r.rep_codigo)           AS total_reportes
FROM dbo.DISTRITO AS d
INNER JOIN dbo.UBICACION AS ub ON ub.dis_codigo = d.dis_codigo
INNER JOIN dbo.REPORTE AS r    ON r.ubi_codigo  = ub.ubi_codigo AND r.rep_activo = 1
GROUP BY d.dis_nombre
ORDER BY total_reportes DESC;
GO

-- CONSULTA 18: Cantidad de usuarios por institucion y rol
SELECT
    i.inst_nombre       AS institucion,
    rl.rol_nombre       AS rol,
    COUNT(u.usu_codigo) AS total_usuarios
FROM dbo.USUARIO AS u
INNER JOIN dbo.INSTITUCION AS i ON i.inst_codigo = u.inst_codigo
INNER JOIN dbo.ROL AS rl        ON rl.rol_codigo = u.rol_codigo
GROUP BY i.inst_nombre, rl.rol_nombre
ORDER BY i.inst_nombre ASC, rl.rol_nombre ASC;
GO

-- CONSULTA 19: Reportes realizados por estudiantes con su estado actual y evidencias
SELECT
    u.usu_nombres + ' ' + u.usu_apellidos           AS estudiante,
    r.rep_codigo,
    r.rep_fecha_hora,
    tr.tip_nombre                                   AS tipo_riesgo,
    ub.ubi_direccion                                AS ubicacion,
    dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) AS estado_actual,
    dbo.fn_ContarEvidenciasReporte(r.rep_codigo)    AS evidencias
FROM dbo.REPORTE AS r
INNER JOIN dbo.USUARIO AS u      ON u.usu_codigo  = r.usu_codigo
INNER JOIN dbo.ROL AS rl         ON rl.rol_codigo = u.rol_codigo AND rl.rol_nombre = 'Estudiante'
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
INNER JOIN dbo.UBICACION AS ub   ON ub.ubi_codigo = r.ubi_codigo
WHERE r.rep_activo = 1
ORDER BY u.usu_apellidos ASC, r.rep_fecha_hora DESC;
GO

-- CONSULTA 20: Notificaciones pendientes de lectura por usuario
SELECT
    u.usu_nombres + ' ' + u.usu_apellidos AS usuario,
    tn.tno_nombre                         AS tipo_notificacion,
    n.rep_codigo,
    n.not_titulo,
    n.not_fecha_hora
FROM dbo.NOTIFICACION AS n
INNER JOIN dbo.USUARIO AS u            ON u.usu_codigo  = n.usu_codigo
INNER JOIN dbo.TIPO_NOTIFICACION AS tn ON tn.tno_codigo = n.tno_codigo
WHERE n.not_leida = 0
ORDER BY n.not_fecha_hora DESC;
GO

-- CONSULTA 21: Tiempo de resolucion y cumplimiento SLA (meta <= 72h) en casos cerrados
SELECT
    r.rep_codigo,
    tr.tip_nombre                                     AS tipo_riesgo,
    dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo) AS horas_resolucion,
    CASE
        WHEN dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo) <= 48 THEN 'Optimo (<= 48h)'
        WHEN dbo.fn_CalcularHorasAtencionReporte(r.rep_codigo) <= 72 THEN 'En plazo (48-72h)'
        ELSE 'Fuera de SLA (> 72h)'
    END AS estado_sla
FROM dbo.REPORTE AS r
INNER JOIN dbo.TIPO_RIESGO AS tr ON tr.tip_codigo = r.tip_codigo
WHERE r.rep_activo = 1
  AND dbo.fn_ObtenerEstadoActualReporte(r.rep_codigo) = 'Cerrado'
ORDER BY horas_resolucion DESC;
GO

-- CONSULTA 22: Productividad del personal y coordinadores de seguridad
SELECT
    u.usu_nombres + ' ' + u.usu_apellidos AS responsable,
    rl.rol_nombre                         AS rol,
    COUNT(DISTINCT s.seg_codigo)          AS total_seguimientos,
    COUNT(DISTINCT a.acc_codigo)          AS total_acciones
FROM dbo.USUARIO AS u
INNER JOIN dbo.ROL AS rl              ON rl.rol_codigo = u.rol_codigo
LEFT JOIN dbo.SEGUIMIENTO AS s        ON s.usu_codigo  = u.usu_codigo
LEFT JOIN dbo.ACCION_REALIZADA AS a   ON a.usu_codigo  = u.usu_codigo
WHERE rl.rol_nombre IN ('Personal de Seguridad', 'Coordinador de Seguridad')
  AND u.usu_estado = 'Activo'
GROUP BY u.usu_nombres, u.usu_apellidos, rl.rol_nombre
ORDER BY total_seguimientos DESC;
GO

-- CONSULTA 23: Tipos de riesgo con mas reportes que el promedio general (subquery en HAVING)
SELECT
    tr.tip_nombre       AS tipo_riesgo,
    COUNT(r.rep_codigo) AS total_reportes
FROM dbo.TIPO_RIESGO AS tr
INNER JOIN dbo.REPORTE AS r ON r.tip_codigo = tr.tip_codigo AND r.rep_activo = 1
GROUP BY tr.tip_nombre
HAVING COUNT(r.rep_codigo) > (
    SELECT AVG(CAST(conteo AS DECIMAL(10,2)))
    FROM (
        SELECT COUNT(*) AS conteo
        FROM dbo.REPORTE
        WHERE rep_activo = 1
        GROUP BY tip_codigo
    ) AS sub
)
ORDER BY total_reportes DESC;
GO

-- CONSULTA 24: Uso de la funcion de tabla para consultar el detalle de la ubicacion #2
SELECT *
FROM dbo.fn_ReportesPorUbicacion(2)
ORDER BY rep_fecha_hora DESC;
GO

PRINT N'=== 24 consultas T-SQL (3 por integrante) listas ===';
GO
