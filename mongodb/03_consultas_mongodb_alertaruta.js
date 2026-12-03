

db = db.getSiblingDB("AlertaRuta");

// CONSULTA 01):
// Bandeja operativa de reportes activos pendientes (no cerrados), ordenados
// por horas transcurridas descendente, aprovechando el Computed Pattern.
print("\n--- CONSULTA 01: Bandeja de reportes abiertos ---");
printjson(
  db.reportes.find(
    { rep_activo: true, estado_actual: { $ne: "Cerrado" } },
    {
      _id: 0,
      rep_codigo: 1,
      estado_actual: 1,
      horas_atencion: 1,
      rep_fecha_hora: 1,
      "tipo_riesgo_resumen.tip_nombre": 1,
      "ubicacion_resumen.inst_nombre": 1,
      "ubicacion_resumen.ubi_direccion": 1,
      "autor_resumen.nombre_completo": 1
    }
  ).sort({ horas_atencion: -1 }).toArray()
);

// CONSULTA 02:
// Trazabilidad completa de seguimientos por reporte usando $lookup y $group,
// contando transiciones y mostrando la secuencia cronologica de estados.
print("\n--- CONSULTA 02: Historial de transiciones por reporte ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true } },
    {
      $lookup: {
        from: "seguimientos",
        localField: "rep_codigo",
        foreignField: "rep_codigo",
        as: "historial_seguimientos"
      }
    },
    { $unwind: "$historial_seguimientos" },
    { $sort: { rep_codigo: 1, "historial_seguimientos.seg_fecha_hora": 1 } },
    {
      $group: {
        _id: "$rep_codigo",
        institucion: { $first: "$ubicacion_resumen.inst_nombre" },
        tipo_riesgo: { $first: "$tipo_riesgo_resumen.tip_nombre" },
        estado_actual: { $first: "$estado_actual" },
        total_transiciones: { $sum: 1 },
        secuencia_estados: { $push: "$historial_seguimientos.estado_nombre" }
      }
    },
    { $sort: { total_transiciones: -1, _id: 1 } }
  ]).toArray()
);


// CONSULTA 03:
// Puntos inseguros recurrentes (2 o mas reportes activos) cruzados con su
// coleccion ubicaciones para obtener coordenadas y su ultimo nivel IA (Subset).
print("\n--- CONSULTA 03: Puntos inseguros recurrentes (>= 2 reportes) ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true } },
    {
      $group: {
        _id: "$ubi_codigo",
        total_reportes: { $sum: 1 },
        reportes_abiertos: {
          $sum: { $cond: [{ $ne: ["$estado_actual", "Cerrado"] }, 1, 0] }
        },
        tipos_detectados: { $addToSet: "$tipo_riesgo_resumen.tip_nombre" }
      }
    },
    { $match: { total_reportes: { $gte: 2 } } },
    {
      $lookup: {
        from: "ubicaciones",
        localField: "_id",
        foreignField: "ubi_codigo",
        as: "ubicacion"
      }
    },
    { $unwind: "$ubicacion" },
    {
      $project: {
        _id: 0,
        ubi_codigo: "$_id",
        institucion: "$ubicacion.institucion_resumen.inst_nombre",
        distrito: "$ubicacion.distrito_resumen.dis_nombre",
        direccion: "$ubicacion.ubi_direccion",
        total_reportes: 1,
        reportes_abiertos: 1,
        tipos_detectados: 1,
        ultima_evaluacion_ia: { $arrayElemAt: ["$ubicacion.ultimas_evaluaciones", 0] }
      }
    },
    { $sort: { total_reportes: -1 } }
  ]).toArray()
);

// CONSULTA 04:
// Reportes activos que NO poseen evidencia fotografica/documental adjunta
// (validando el arreglo embebido evidencias_resumen con $size: 0).
print("\n--- CONSULTA 04: Reportes sin evidencia adjunta ---");
printjson(
  db.reportes.find(
    { rep_activo: true, evidencias_resumen: { $size: 0 } },
    {
      _id: 0,
      rep_codigo: 1,
      rep_fecha_hora: 1,
      estado_actual: 1,
      "tipo_riesgo_resumen.tip_nombre": 1,
      "ubicacion_resumen.ubi_direccion": 1,
      "autor_resumen.nombre_completo": 1
    }
  ).sort({ rep_fecha_hora: -1 }).toArray()
);


// CONSULTA 05:
// Concentracion de incidentes por franja horaria y tipo de riesgo, evidenciando
// la alta incidencia nocturna (18:00-23:59) alrededor de los campus.
print("\n--- CONSULTA 05: Incidentes por franja horaria y tipo de riesgo ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true } },
    {
      $group: {
        _id: {
          franja_horaria: "$franja_horaria",
          tipo_riesgo: "$tipo_riesgo_resumen.tip_nombre"
        },
        total_reportes: { $sum: 1 }
      }
    },
    {
      $project: {
        _id: 0,
        franja_horaria: "$_id.franja_horaria",
        tipo_riesgo: "$_id.tipo_riesgo",
        total_reportes: 1
      }
    },
    { $sort: { franja_horaria: 1, total_reportes: -1 } }
  ]).toArray()
);

// CONSULTA 06:
// Evolucion mensual de reportes por institucion, calculando total, cerrados
// y porcentaje de cierre mensual.
print("\n--- CONSULTA 06: Evolucion mensual de reportes por institucion ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true } },
    {
      $group: {
        _id: {
          anio: { $year: "$rep_fecha_hora" },
          mes: { $month: "$rep_fecha_hora" },
          institucion: "$ubicacion_resumen.inst_nombre"
        },
        total_reportes: { $sum: 1 },
        cerrados: {
          $sum: { $cond: [{ $eq: ["$estado_actual", "Cerrado"] }, 1, 0] }
        }
      }
    },
    {
      $project: {
        _id: 0,
        anio: "$_id.anio",
        mes: "$_id.mes",
        institucion: "$_id.institucion",
        total_reportes: 1,
        cerrados: 1,
        porcentaje_cierre: {
          $round: [{ $multiply: [{ $divide: ["$cerrados", "$total_reportes"] }, 100] }, 2]
        }
      }
    },
    { $sort: { anio: 1, mes: 1, total_reportes: -1 } }
  ]).toArray()
);



// CONSULTA 07:
// Ultima evaluacion de riesgo por ubicacion filtrando zonas con nivel 'Alto' o
// 'Critico', ordenadas por puntaje descendente.
print("\n--- CONSULTA 07: Ultima evaluacion IA por ubicacion (Alto / Critico) ---");
printjson(
  db.evaluaciones_riesgo.aggregate([
    { $sort: { ubi_codigo: 1, eva_fecha_hora: -1, eva_codigo: -1 } },
    {
      $group: {
        _id: "$ubi_codigo",
        ultima_fecha: { $first: "$eva_fecha_hora" },
        ultimo_puntaje: { $first: "$eva_puntaje" },
        nivel: { $first: "$nivel_riesgo_resumen.niv_nombre" },
        prioridad: { $first: "$nivel_riesgo_resumen.niv_prioridad" },
        modelo_ia: { $first: "$modelo_ia_resumen.mia_nombre" },
        observacion: { $first: "$eva_observacion" }
      }
    },
    { $match: { nivel: { $in: ["Alto", "Critico"] } } },
    {
      $lookup: {
        from: "ubicaciones",
        localField: "_id",
        foreignField: "ubi_codigo",
        as: "ubicacion"
      }
    },
    { $unwind: "$ubicacion" },
    {
      $project: {
        _id: 0,
        ubi_codigo: "$_id",
        institucion: "$ubicacion.institucion_resumen.inst_nombre",
        direccion: "$ubicacion.ubi_direccion",
        nivel: 1,
        ultimo_puntaje: 1,
        modelo_ia: 1,
        ultima_fecha: 1,
        observacion: 1
      }
    },
    { $sort: { ultimo_puntaje: -1 } }
  ]).toArray()
);

// CONSULTA 08:
// Comparativa de modelos de IA activos segun cantidad de evaluaciones emitidas,
// puntaje promedio, puntaje maximo y alertas criticas detectadas.
print("\n--- CONSULTA 08: Desempeno comparativo de modelos de IA ---");
printjson(
  db.modelos_ia.aggregate([
    { $match: { mia_estado: true } },
    {
      $lookup: {
        from: "evaluaciones_riesgo",
        localField: "mia_codigo",
        foreignField: "mia_codigo",
        as: "evaluaciones"
      }
    },
    { $unwind: "$evaluaciones" },
    {
      $group: {
        _id: {
          mia_codigo: "$mia_codigo",
          mia_nombre: "$mia_nombre",
          mia_version: "$mia_version"
        },
        total_evaluaciones: { $sum: 1 },
        puntaje_promedio: { $avg: "$evaluaciones.eva_puntaje" },
        puntaje_maximo: { $max: "$evaluaciones.eva_puntaje" },
        alertas_criticas: {
          $sum: {
            $cond: [{ $eq: ["$evaluaciones.nivel_riesgo_resumen.niv_nombre", "Critico"] }, 1, 0]
          }
        }
      }
    },
    {
      $project: {
        _id: 0,
        modelo: "$_id.mia_nombre",
        version: "$_id.mia_version",
        total_evaluaciones: 1,
        puntaje_promedio: { $round: ["$puntaje_promedio", 2] },
        puntaje_maximo: 1,
        alertas_criticas: 1
      }
    },
    { $sort: { total_evaluaciones: -1, puntaje_promedio: -1 } }
  ]).toArray()
);


// CONSULTA 09:
// Participacion de entidades externas (Serenazgo, PNP, Luz del Sur,
// Municipalidades) en la atencion de incidentes y cantidad de casos cerrados.
print("\n--- CONSULTA 09: Coordinacion con entidades externas ---");
printjson(
  db.acciones_realizadas.aggregate([
    { $match: { ent_codigo: { $ne: null } } },
    {
      $lookup: {
        from: "reportes",
        localField: "rep_codigo",
        foreignField: "rep_codigo",
        as: "reporte"
      }
    },
    { $unwind: "$reporte" },
    {
      $group: {
        _id: {
          ent_codigo: "$ent_codigo",
          ent_nombre: "$entidad_externa_resumen.ent_nombre",
          ent_tipo: "$entidad_externa_resumen.ent_tipo"
        },
        acciones_coordinadas: { $sum: 1 },
        casos_cerrados: {
          $sum: { $cond: [{ $eq: ["$reporte.estado_actual", "Cerrado"] }, 1, 0] }
        }
      }
    },
    {
      $project: {
        _id: 0,
        entidad_externa: "$_id.ent_nombre",
        categoria: "$_id.ent_tipo",
        acciones_coordinadas: 1,
        casos_cerrados: 1
      }
    },
    { $sort: { acciones_coordinadas: -1 } }
  ]).toArray()
);

// CONSULTA 10:
// Distribucion de tipos de accion diferenciando acciones internas vs externas.
print("\n--- CONSULTA 10: Tipos de accion internas vs con entidad externa ---");
printjson(
  db.acciones_realizadas.aggregate([
    {
      $group: {
        _id: "$tipo_accion_nombre",
        total_acciones: { $sum: 1 },
        acciones_internas: {
          $sum: { $cond: [{ $eq: ["$ent_codigo", null] }, 1, 0] }
        },
        acciones_externas: {
          $sum: { $cond: [{ $ne: ["$ent_codigo", null] }, 1, 0] }
        }
      }
    },
    {
      $project: {
        _id: 0,
        tipo_accion: "$_id",
        total_acciones: 1,
        acciones_internas: 1,
        acciones_externas: 1
      }
    },
    { $sort: { total_acciones: -1 } }
  ]).toArray()
);

// CONSULTA 11:
// Puntos inseguros ubicados dentro de un radio de 1500 metros alrededor de
// UPC Campus Monterrico ([-76.962903, -12.104065]), ordenados por distancia.
print("\n--- CONSULTA 11: Puntos inseguros cercanos a UPC Monterrico (<= 1.5 km) ---");
printjson(
  db.ubicaciones.aggregate([
    {
      $geoNear: {
        near: { type: "Point", coordinates: [-76.962903, -12.104065] },
        distanceField: "distancia_metros",
        maxDistance: 1500,
        spherical: true
      }
    },
    {
      $project: {
        _id: 0,
        ubi_codigo: 1,
        ubi_direccion: 1,
        distrito: "$distrito_resumen.dis_nombre",
        distancia_metros: { $round: ["$distancia_metros", 1] },
        ultima_evaluacion: { $arrayElemAt: ["$ultimas_evaluaciones", 0] }
      }
    }
  ]).toArray()
);

// CONSULTA 12:
// Tablero ejecutivo por institucion educativa con volumen de reportes,
// cerrados, abiertos y horas promedio de atencion.
print("\n--- CONSULTA 12: Resumen ejecutivo por institucion ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true } },
    {
      $group: {
        _id: {
          inst_codigo: "$ubicacion_resumen.inst_codigo",
          inst_nombre: "$ubicacion_resumen.inst_nombre"
        },
        total_reportes: { $sum: 1 },
        cerrados: {
          $sum: { $cond: [{ $eq: ["$estado_actual", "Cerrado"] }, 1, 0] }
        },
        abiertos: {
          $sum: { $cond: [{ $ne: ["$estado_actual", "Cerrado"] }, 1, 0] }
        },
        promedio_horas_atencion: { $avg: "$horas_atencion" }
      }
    },
    {
      $project: {
        _id: 0,
        inst_codigo: "$_id.inst_codigo",
        institucion: "$_id.inst_nombre",
        total_reportes: 1,
        cerrados: 1,
        abiertos: 1,
        promedio_horas_atencion: { $round: ["$promedio_horas_atencion", 2] }
      }
    },
    { $sort: { total_reportes: -1 } }
  ]).toArray()
);

// CONSULTA 13:
// Notificaciones pendientes de lectura enriquecidas con datos del usuario
// destinatario y tipo de aviso, ordenadas de la mas reciente a la mas antigua.
print("\n--- CONSULTA 13: Notificaciones no leidas con destinatario ---");
printjson(
  db.notificaciones.aggregate([
    { $match: { not_leida: false } },
    {
      $lookup: {
        from: "usuarios",
        localField: "usu_codigo",
        foreignField: "usu_codigo",
        as: "destinatario"
      }
    },
    { $unwind: "$destinatario" },
    {
      $project: {
        _id: 0,
        not_codigo: 1,
        rep_codigo: 1,
        tipo_notificacion: "$tipo_notificacion_nombre",
        destinatario: {
          $concat: ["$destinatario.usu_nombres", " ", "$destinatario.usu_apellidos"]
        },
        correo: "$destinatario.usu_correo",
        not_titulo: 1,
        not_mensaje: 1,
        not_fecha_hora: 1
      }
    },
    { $sort: { not_fecha_hora: -1 } }
  ]).toArray()
);

// CONSULTA 14:
// Clasificacion de reportes cerrados por rango de cumplimiento SLA usando
// $bucket (0-48h Optimo, 48-72h En plazo, >72h Fuera de SLA).
print("\n--- CONSULTA 14: Cumplimiento SLA de reportes cerrados ($bucket) ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true, estado_actual: "Cerrado" } },
    {
      $bucket: {
        groupBy: "$horas_atencion",
        boundaries: [0, 48.01, 72.01, 10000],
        default: "Otro",
        output: {
          cantidad_reportes: { $sum: 1 },
          promedio_horas: { $avg: "$horas_atencion" },
          codigos_reporte: { $push: "$rep_codigo" }
        }
      }
    }
  ]).toArray()
);

// CONSULTA 15:
// Productividad del personal y coordinadores de seguridad activos cruzando
// usuarios con seguimientos y acciones_realizadas.
print("\n--- CONSULTA 15: Productividad del personal de seguridad ---");
printjson(
  db.usuarios.aggregate([
    {
      $match: {
        usu_estado: "Activo",
        "rol_resumen.rol_nombre": { $in: ["Personal de Seguridad", "Coordinador de Seguridad"] }
      }
    },
    {
      $lookup: {
        from: "seguimientos",
        localField: "usu_codigo",
        foreignField: "usu_codigo",
        as: "seguimientos_reg"
      }
    },
    {
      $lookup: {
        from: "acciones_realizadas",
        localField: "usu_codigo",
        foreignField: "usu_codigo",
        as: "acciones_reg"
      }
    },
    {
      $project: {
        _id: 0,
        usu_codigo: 1,
        responsable: { $concat: ["$usu_nombres", " ", "$usu_apellidos"] },
        rol: "$rol_resumen.rol_nombre",
        institucion: "$institucion_resumen.inst_nombre",
        total_seguimientos: { $size: "$seguimientos_reg" },
        total_acciones: { $size: "$acciones_reg" }
      }
    },
    { $sort: { total_seguimientos: -1, total_acciones: -1 } }
  ]).toArray()
);

// CONSULTA 16:
// Panel analitico consolidado mediante $facet que entrega en una sola consulta:
// (a) ranking por tipo de riesgo, (b) distribucion por estado actual y
// (c) distribucion de evidencias por formato.
print("\n--- CONSULTA 16: Dashboard consolidado multi-metrica ($facet) ---");
printjson(
  db.reportes.aggregate([
    { $match: { rep_activo: true } },
    {
      $facet: {
        por_tipo_riesgo: [
          {
            $group: {
              _id: "$tipo_riesgo_resumen.tip_nombre",
              total: { $sum: 1 }
            }
          },
          { $sort: { total: -1 } }
        ],
        por_estado_actual: [
          {
            $group: {
              _id: "$estado_actual",
              total: { $sum: 1 }
            }
          },
          { $sort: { total: -1 } }
        ],
        evidencias_por_formato: [
          { $unwind: "$evidencias_resumen" },
          {
            $group: {
              _id: "$evidencias_resumen.tev_nombre",
              total_archivos: { $sum: 1 }
            }
          },
          { $sort: { total_archivos: -1 } }
        ]
      }
    }
  ]).toArray()
);

print("\n=== 16 consultas MongoDB (2 por integrante) ejecutadas correctamente ===");
