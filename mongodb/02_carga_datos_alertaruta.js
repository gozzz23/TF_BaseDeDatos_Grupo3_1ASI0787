/* ============================================================================
   PROYECTO:    AlertaRuta (Startup: RutaSegura Tech)
   CURSO:       1ASI0400 / 1ASI0787 - Base de Datos (UPC)
   ARCHIVO:     02_carga_datos_alertaruta.js
   DESCRIPCION: Carga inicial de 260 documentos en las 20 colecciones de
                MongoDB, sincronizada al 100% con 02_dml_carga_datos_alertaruta.sql
                e incorporando los patrones de modelado NoSQL (GeoJSON,
                Extended Reference, Subset y Computed Pattern).
   PREREQUISITO: Ejecutar primero 01_crear_colecciones_y_validacion_alertaruta.js
   ============================================================================ */

db = db.getSiblingDB("AlertaRuta");

// 1. distritos (10 documentos - Tabla ERD: DISTRITO)
db.distritos.insertMany([
  {
    _id: 1,
    dis_codigo: 1,
    dis_nombre: "Santiago de Surco",
    dis_estado: true
  },
  {
    _id: 2,
    dis_codigo: 2,
    dis_nombre: "San Miguel",
    dis_estado: true
  },
  {
    _id: 3,
    dis_codigo: 3,
    dis_nombre: "Chorrillos",
    dis_estado: true
  },
  {
    _id: 4,
    dis_codigo: 4,
    dis_nombre: "San Isidro",
    dis_estado: true
  },
  {
    _id: 5,
    dis_codigo: 5,
    dis_nombre: "La Molina",
    dis_estado: true
  },
  {
    _id: 6,
    dis_codigo: 6,
    dis_nombre: "Brena",
    dis_estado: true
  },
  {
    _id: 7,
    dis_codigo: 7,
    dis_nombre: "Villa El Salvador",
    dis_estado: true
  },
  {
    _id: 8,
    dis_codigo: 8,
    dis_nombre: "Magdalena del Mar",
    dis_estado: true
  },
  {
    _id: 9,
    dis_codigo: 9,
    dis_nombre: "Bellavista",
    dis_estado: true
  },
  {
    _id: 10,
    dis_codigo: 10,
    dis_nombre: "Santa Anita",
    dis_estado: true
  }
]);

// 2. tipos_institucion (4 documentos - Tabla ERD: TIPO_INSTITUCION)
db.tipos_institucion.insertMany([
  {
    _id: 1,
    tin_codigo: 1,
    tin_nombre: "Universidad Privada",
    tin_estado: true
  },
  {
    _id: 2,
    tin_codigo: 2,
    tin_nombre: "Universidad Publica",
    tin_estado: true
  },
  {
    _id: 3,
    tin_codigo: 3,
    tin_nombre: "Instituto Superior Tecnologico",
    tin_estado: true
  },
  {
    _id: 4,
    tin_codigo: 4,
    tin_nombre: "Centro Preuniversitario",
    tin_estado: true
  }
]);

// 3. roles (4 documentos - Tabla ERD: ROL)
db.roles.insertMany([
  {
    _id: 1,
    rol_codigo: 1,
    rol_nombre: "Estudiante",
    rol_descripcion: "Registra puntos inseguros, adjunta evidencias y consulta el seguimiento de sus reportes.",
    rol_estado: true
  },
  {
    _id: 2,
    rol_codigo: 2,
    rol_nombre: "Personal de Seguridad",
    rol_descripcion: "Revisa, verifica, atiende reportes y registra seguimientos y acciones ejecutadas.",
    rol_estado: true
  },
  {
    _id: 3,
    rol_codigo: 3,
    rol_nombre: "Coordinador de Seguridad",
    rol_descripcion: "Supervisa casos prioritarios, gestiona escalamientos y coordina con entidades externas.",
    rol_estado: true
  },
  {
    _id: 4,
    rol_codigo: 4,
    rol_nombre: "Administrador Institucional",
    rol_descripcion: "Administra usuarios, ubicaciones, reportes estadisticos y configuracion de la sede.",
    rol_estado: true
  }
]);

// 4. tipos_riesgo (6 documentos - Tabla ERD: TIPO_RIESGO)
db.tipos_riesgo.insertMany([
  {
    _id: 1,
    tip_codigo: 1,
    tip_nombre: "Falta de iluminacion",
    tip_descripcion: "Postes averiados, alumbrado publico deficiente o tramos oscuros en horario nocturno.",
    tip_estado: true
  },
  {
    _id: 2,
    tip_codigo: 2,
    tip_nombre: "Robo o hurto",
    tip_descripcion: "Asaltos al paso, arrebato de celulares, mochilas o pertenencias cerca del campus.",
    tip_estado: true
  },
  {
    _id: 3,
    tip_codigo: 3,
    tip_nombre: "Infraestructura danada",
    tip_descripcion: "Veredas rotas, buzones sin tapa, pistas deterioradas u obstaculos peligrosos para peatones.",
    tip_estado: true
  },
  {
    _id: 4,
    tip_codigo: 4,
    tip_nombre: "Cruce peligroso",
    tip_descripcion: "Intersecciones sin semaforo, falta de senalizacion peatonal o vehiculos a alta velocidad.",
    tip_estado: true
  },
  {
    _id: 5,
    tip_codigo: 5,
    tip_nombre: "Actividad sospechosa",
    tip_descripcion: "Presencia reiterada de personas en actitud sospechosa o merodeo en paraderos y accesos.",
    tip_estado: true
  },
  {
    _id: 6,
    tip_codigo: 6,
    tip_nombre: "Acoso callejero",
    tip_descripcion: "Incidentes de hostigamiento verbal o fisico a estudiantes durante su trayecto.",
    tip_estado: true
  }
]);

// 5. tipos_evidencia (4 documentos - Tabla ERD: TIPO_EVIDENCIA)
db.tipos_evidencia.insertMany([
  {
    _id: 1,
    tev_codigo: 1,
    tev_nombre: "Fotografia",
    tev_estado: true
  },
  {
    _id: 2,
    tev_codigo: 2,
    tev_nombre: "Video",
    tev_estado: true
  },
  {
    _id: 3,
    tev_codigo: 3,
    tev_nombre: "Captura de Camara",
    tev_estado: true
  },
  {
    _id: 4,
    tev_codigo: 4,
    tev_nombre: "Documento o Denuncia",
    tev_estado: true
  }
]);

// 6. estados_reporte (5 documentos - Tabla ERD: ESTADO_REPORTE)
db.estados_reporte.insertMany([
  {
    _id: 1,
    est_codigo: 1,
    est_nombre: "Registrado",
    est_descripcion: "Reporte ingresado por el estudiante y pendiente de revision inicial.",
    est_orden: 1,
    est_activo: true
  },
  {
    _id: 2,
    est_codigo: 2,
    est_nombre: "En revision",
    est_descripcion: "Personal de seguridad verifica ubicacion, evidencia y veracidad del incidente.",
    est_orden: 2,
    est_activo: true
  },
  {
    _id: 3,
    est_codigo: 3,
    est_nombre: "En atencion",
    est_descripcion: "Caso asignado y con acciones operativas o coordinaciones en ejecucion.",
    est_orden: 3,
    est_activo: true
  },
  {
    _id: 4,
    est_codigo: 4,
    est_nombre: "Atendido",
    est_descripcion: "Accion ejecutada; pendiente de verificacion final y conformidad para cierre.",
    est_orden: 4,
    est_activo: true
  },
  {
    _id: 5,
    est_codigo: 5,
    est_nombre: "Cerrado",
    est_descripcion: "Incidente verificado y concluido formalmente con registro de cierre.",
    est_orden: 5,
    est_activo: true
  }
]);

// 7. tipos_accion (6 documentos - Tabla ERD: TIPO_ACCION)
db.tipos_accion.insertMany([
  {
    _id: 1,
    tac_codigo: 1,
    tac_nombre: "Verificacion en campo",
    tac_descripcion: "Despliegue de agente de seguridad para inspeccionar el punto reportado.",
    tac_estado: true
  },
  {
    _id: 2,
    tac_codigo: 2,
    tac_nombre: "Revision de camaras",
    tac_descripcion: "Analisis de grabaciones CCTV de accesos y perimetro institucional.",
    tac_estado: true
  },
  {
    _id: 3,
    tac_codigo: 3,
    tac_nombre: "Refuerzo de patrullaje",
    tac_descripcion: "Incremento de rondas preventivas en horarios de ingreso y salida de clases.",
    tac_estado: true
  },
  {
    _id: 4,
    tac_codigo: 4,
    tac_nombre: "Coordinacion municipal",
    tac_descripcion: "Solicitud formal a serenazgo o gerencia de obras/alumbrado de la municipalidad.",
    tac_estado: true
  },
  {
    _id: 5,
    tac_codigo: 5,
    tac_nombre: "Reporte a empresa electrica",
    tac_descripcion: "Gestion de ticket tecnico para reparacion de alumbrado publico.",
    tac_estado: true
  },
  {
    _id: 6,
    tac_codigo: 6,
    tac_nombre: "Senalizacion preventiva",
    tac_descripcion: "Instalacion temporal de avisos o alerta preventiva a la comunidad estudiantil.",
    tac_estado: true
  }
]);

// 8. entidades_externas (6 documentos - Tabla ERD: ENTIDAD_EXTERNA)
db.entidades_externas.insertMany([
  {
    _id: 1,
    ent_codigo: 1,
    ent_nombre: "Serenazgo de Santiago de Surco",
    ent_tipo: "Municipalidad / Serenazgo",
    ent_estado: true
  },
  {
    _id: 2,
    ent_codigo: 2,
    ent_nombre: "Serenazgo de San Miguel",
    ent_tipo: "Municipalidad / Serenazgo",
    ent_estado: true
  },
  {
    _id: 3,
    ent_codigo: 3,
    ent_nombre: "Serenazgo de Chorrillos",
    ent_tipo: "Municipalidad / Serenazgo",
    ent_estado: true
  },
  {
    _id: 4,
    ent_codigo: 4,
    ent_nombre: "Policia Nacional del Peru - PNP",
    ent_tipo: "Fuerza Policial",
    ent_estado: true
  },
  {
    _id: 5,
    ent_codigo: 5,
    ent_nombre: "Luz del Sur",
    ent_tipo: "Empresa de Servicios",
    ent_estado: true
  },
  {
    _id: 6,
    ent_codigo: 6,
    ent_nombre: "Municipalidad de Brena",
    ent_tipo: "Municipalidad / Obras",
    ent_estado: true
  }
]);

// 9. niveles_riesgo (4 documentos - Tabla ERD: NIVEL_RIESGO)
db.niveles_riesgo.insertMany([
  {
    _id: 1,
    niv_codigo: 1,
    niv_nombre: "Bajo",
    niv_descripcion: "Incidencia aislada o controlada; requiere monitoreo rutinario.",
    niv_prioridad: 1,
    niv_estado: true
  },
  {
    _id: 2,
    niv_codigo: 2,
    niv_nombre: "Medio",
    niv_descripcion: "Riesgo moderado con recurrencia ocasional; requiere acciones preventivas.",
    niv_prioridad: 2,
    niv_estado: true
  },
  {
    _id: 3,
    niv_codigo: 3,
    niv_nombre: "Alto",
    niv_descripcion: "Zona con incidentes frecuentes o impacto directo; requiere atencion prioritaria.",
    niv_prioridad: 3,
    niv_estado: true
  },
  {
    _id: 4,
    niv_codigo: 4,
    niv_nombre: "Critico",
    niv_descripcion: "Punto critico reincidente con alto peligro; requiere intervencion inmediata.",
    niv_prioridad: 4,
    niv_estado: true
  }
]);

// 10. modelos_ia (4 documentos - Tabla ERD: MODELO_IA)
db.modelos_ia.insertMany([
  {
    _id: 1,
    mia_codigo: 1,
    mia_nombre: "Evaluacion Manual Seguridad",
    mia_version: "1.0",
    mia_descripcion: "Clasificacion realizada directamente por el coordinador de seguridad.",
    mia_estado: true
  },
  {
    _id: 2,
    mia_codigo: 2,
    mia_nombre: "Motor Reglas AlertaRuta",
    mia_version: "1.2",
    mia_descripcion: "Reglas heuristicas basadas en frecuencia, franja nocturna y tipo de riesgo.",
    mia_estado: true
  },
  {
    _id: 3,
    mia_codigo: 3,
    mia_nombre: "AlertaRuta RiskPredict ML",
    mia_version: "2.0",
    mia_descripcion: "Modelo supervisado Random Forest entrenado con historico de ubicaciones y horarios.",
    mia_estado: true
  },
  {
    _id: 4,
    mia_codigo: 4,
    mia_nombre: "AlertaRuta SpatioTemporal GNN",
    mia_version: "2.1",
    mia_descripcion: "Modelo espacio-temporal para estimacion dinamica de puntos criticos urbanos.",
    mia_estado: true
  }
]);

// 11. tipos_notificacion (5 documentos - Tabla ERD: TIPO_NOTIFICACION)
db.tipos_notificacion.insertMany([
  {
    _id: 1,
    tno_codigo: 1,
    tno_nombre: "Confirmacion de registro",
    tno_descripcion: "Notifica al estudiante que su reporte fue registrado en AlertaRuta.",
    tno_estado: true
  },
  {
    _id: 2,
    tno_codigo: 2,
    tno_nombre: "Cambio de estado",
    tno_descripcion: "Informa actualizacion de estado en el flujo de atencion del reporte.",
    tno_estado: true
  },
  {
    _id: 3,
    tno_codigo: 3,
    tno_nombre: "Nueva accion registrada",
    tno_descripcion: "Comunica que el equipo de seguridad ejecuto una accion sobre el caso.",
    tno_estado: true
  },
  {
    _id: 4,
    tno_codigo: 4,
    tno_nombre: "Cierre de reporte",
    tno_descripcion: "Notifica el cierre formal del reporte y el resultado obtenido.",
    tno_estado: true
  },
  {
    _id: 5,
    tno_codigo: 5,
    tno_nombre: "Alerta preventiva de zona",
    tno_descripcion: "Advierte a la comunidad sobre incremento del nivel de riesgo en una ruta.",
    tno_estado: true
  }
]);

// 12. instituciones (5 documentos - Tabla ERD: INSTITUCION)
db.instituciones.insertMany([
  {
    _id: 1,
    inst_codigo: 1,
    tin_codigo: 1,
    dis_codigo: 1,
    inst_nombre: "UPC - Campus Monterrico",
    inst_direccion: "Prolongacion Primavera 2390, Monterrico",
    inst_correo: "seguridad.monterrico@upc.edu.pe",
    inst_telefono: "01-3133333",
    inst_estado: true,
    tipo_institucion_resumen: {
      tin_codigo: 1,
      tin_nombre: "Universidad Privada"
    },
    distrito_resumen: {
      dis_codigo: 1,
      dis_nombre: "Santiago de Surco"
    }
  },
  {
    _id: 2,
    inst_codigo: 2,
    tin_codigo: 1,
    dis_codigo: 2,
    inst_nombre: "UPC - Campus San Miguel",
    inst_direccion: "Av. La Marina 2810, San Miguel",
    inst_correo: "seguridad.sanmiguel@upc.edu.pe",
    inst_telefono: "01-3133334",
    inst_estado: true,
    tipo_institucion_resumen: {
      tin_codigo: 1,
      tin_nombre: "Universidad Privada"
    },
    distrito_resumen: {
      dis_codigo: 2,
      dis_nombre: "San Miguel"
    }
  },
  {
    _id: 3,
    inst_codigo: 3,
    tin_codigo: 1,
    dis_codigo: 3,
    inst_nombre: "UPC - Campus Villa",
    inst_direccion: "Av. Alameda San Marcos cuadra 2, Villa",
    inst_correo: "seguridad.villa@upc.edu.pe",
    inst_telefono: "01-3133335",
    inst_estado: true,
    tipo_institucion_resumen: {
      tin_codigo: 1,
      tin_nombre: "Universidad Privada"
    },
    distrito_resumen: {
      dis_codigo: 3,
      dis_nombre: "Chorrillos"
    }
  },
  {
    _id: 4,
    inst_codigo: 4,
    tin_codigo: 2,
    dis_codigo: 6,
    inst_nombre: "Universidad Nacional Federico Villarreal",
    inst_direccion: "Av. Oscar R. Benavides 450, Cercado/Brena",
    inst_correo: "seguridad@unfv.edu.pe",
    inst_telefono: "01-7480888",
    inst_estado: true,
    tipo_institucion_resumen: {
      tin_codigo: 2,
      tin_nombre: "Universidad Publica"
    },
    distrito_resumen: {
      dis_codigo: 6,
      dis_nombre: "Brena"
    }
  },
  {
    _id: 5,
    inst_codigo: 5,
    tin_codigo: 3,
    dis_codigo: 10,
    inst_nombre: "TECSUP - Campus Santa Anita",
    inst_direccion: "Av. Cascanueces 2221, Santa Anita",
    inst_correo: "seguridad@tecsup.edu.pe",
    inst_telefono: "01-3173900",
    inst_estado: true,
    tipo_institucion_resumen: {
      tin_codigo: 3,
      tin_nombre: "Instituto Superior Tecnologico"
    },
    distrito_resumen: {
      dis_codigo: 10,
      dis_nombre: "Santa Anita"
    }
  }
]);

// 13. usuarios (16 documentos - Tabla ERD: USUARIO)
db.usuarios.insertMany([
  {
    _id: 1,
    usu_codigo: 1,
    inst_codigo: 1,
    rol_codigo: 1,
    usu_nombres: "Kenn James",
    usu_apellidos: "Malca Ramirez",
    usu_correo: "u20251k440@upc.edu.pe",
    usu_telefono: "987654301",
    usu_contrasena: "SHA256$demo_hash_01",
    usu_fecha_registro: ISODate("2026-08-15T09:00:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 2,
    usu_codigo: 2,
    inst_codigo: 1,
    rol_codigo: 1,
    usu_nombres: "Carlos Zahid",
    usu_apellidos: "Padilla Rosales",
    usu_correo: "u20251d577@upc.edu.pe",
    usu_telefono: "987654302",
    usu_contrasena: "SHA256$demo_hash_02",
    usu_fecha_registro: ISODate("2026-08-16T10:15:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 3,
    usu_codigo: 3,
    inst_codigo: 1,
    rol_codigo: 1,
    usu_nombres: "Gonzalo Eduardo",
    usu_apellidos: "Becerra Cusirramos",
    usu_correo: "u202517627@upc.edu.pe",
    usu_telefono: "987654303",
    usu_contrasena: "SHA256$demo_hash_03",
    usu_fecha_registro: ISODate("2026-08-17T11:30:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 4,
    usu_codigo: 4,
    inst_codigo: 2,
    rol_codigo: 1,
    usu_nombres: "Joseph Smith",
    usu_apellidos: "Ponce Galarza",
    usu_correo: "u202516816@upc.edu.pe",
    usu_telefono: "987654304",
    usu_contrasena: "SHA256$demo_hash_04",
    usu_fecha_registro: ISODate("2026-08-18T14:20:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 5,
    usu_codigo: 5,
    inst_codigo: 2,
    rol_codigo: 1,
    usu_nombres: "Sebastian",
    usu_apellidos: "Nunez Huamanyalli",
    usu_correo: "u20241i827@upc.edu.pe",
    usu_telefono: "987654305",
    usu_contrasena: "SHA256$demo_hash_05",
    usu_fecha_registro: ISODate("2026-08-19T16:45:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 6,
    usu_codigo: 6,
    inst_codigo: 3,
    rol_codigo: 1,
    usu_nombres: "Marcelo Stefano",
    usu_apellidos: "Garcia Dioses",
    usu_correo: "u202511764@upc.edu.pe",
    usu_telefono: "987654306",
    usu_contrasena: "SHA256$demo_hash_06",
    usu_fecha_registro: ISODate("2026-08-20T08:50:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 7,
    usu_codigo: 7,
    inst_codigo: 4,
    rol_codigo: 1,
    usu_nombres: "Jaime",
    usu_apellidos: "Flores Quispe",
    usu_correo: "jflores@unfv.edu.pe",
    usu_telefono: "987654307",
    usu_contrasena: "SHA256$demo_hash_07",
    usu_fecha_registro: ISODate("2026-08-22T12:10:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 8,
    usu_codigo: 8,
    inst_codigo: 5,
    rol_codigo: 1,
    usu_nombres: "Tristan",
    usu_apellidos: "Garcia Paredes",
    usu_correo: "tgarcia@tecsup.edu.pe",
    usu_telefono: "987654308",
    usu_contrasena: "SHA256$demo_hash_08",
    usu_fecha_registro: ISODate("2026-08-25T15:00:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 5,
      inst_nombre: "TECSUP - Campus Santa Anita"
    },
    rol_resumen: {
      rol_codigo: 1,
      rol_nombre: "Estudiante"
    }
  },
  {
    _id: 9,
    usu_codigo: 9,
    inst_codigo: 1,
    rol_codigo: 2,
    usu_nombres: "Andy",
    usu_apellidos: "Anaya Avila",
    usu_correo: "aanaya@upc.edu.pe",
    usu_telefono: "998111201",
    usu_contrasena: "SHA256$demo_hash_09",
    usu_fecha_registro: ISODate("2026-08-10T08:00:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    rol_resumen: {
      rol_codigo: 2,
      rol_nombre: "Personal de Seguridad"
    }
  },
  {
    _id: 10,
    usu_codigo: 10,
    inst_codigo: 2,
    rol_codigo: 2,
    usu_nombres: "Denzel Patrick",
    usu_apellidos: "Pardo Tisnado",
    usu_correo: "dpardo@upc.edu.pe",
    usu_telefono: "998111202",
    usu_contrasena: "SHA256$demo_hash_10",
    usu_fecha_registro: ISODate("2026-08-10T08:05:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    rol_resumen: {
      rol_codigo: 2,
      rol_nombre: "Personal de Seguridad"
    }
  },
  {
    _id: 11,
    usu_codigo: 11,
    inst_codigo: 3,
    rol_codigo: 2,
    usu_nombres: "Cesar Jeremy",
    usu_apellidos: "Alfaro Anaya",
    usu_correo: "calfaro@upc.edu.pe",
    usu_telefono: "998111203",
    usu_contrasena: "SHA256$demo_hash_11",
    usu_fecha_registro: ISODate("2026-08-10T08:10:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    rol_resumen: {
      rol_codigo: 2,
      rol_nombre: "Personal de Seguridad"
    }
  },
  {
    _id: 12,
    usu_codigo: 12,
    inst_codigo: 4,
    rol_codigo: 2,
    usu_nombres: "Luis Alberto",
    usu_apellidos: "Rojas Mendoza",
    usu_correo: "lrojas@unfv.edu.pe",
    usu_telefono: "998111204",
    usu_contrasena: "SHA256$demo_hash_12",
    usu_fecha_registro: ISODate("2026-08-11T08:00:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    rol_resumen: {
      rol_codigo: 2,
      rol_nombre: "Personal de Seguridad"
    }
  },
  {
    _id: 13,
    usu_codigo: 13,
    inst_codigo: 1,
    rol_codigo: 3,
    usu_nombres: "Javier",
    usu_apellidos: "Dioses Salazar",
    usu_correo: "jdioses@upc.edu.pe",
    usu_telefono: "998222301",
    usu_contrasena: "SHA256$demo_hash_13",
    usu_fecha_registro: ISODate("2026-08-01T09:00:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    rol_resumen: {
      rol_codigo: 3,
      rol_nombre: "Coordinador de Seguridad"
    }
  },
  {
    _id: 14,
    usu_codigo: 14,
    inst_codigo: 5,
    rol_codigo: 3,
    usu_nombres: "Rosa Elena",
    usu_apellidos: "Caceres Navarro",
    usu_correo: "rcaceres@tecsup.edu.pe",
    usu_telefono: "998222302",
    usu_contrasena: "SHA256$demo_hash_14",
    usu_fecha_registro: ISODate("2026-08-05T09:30:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 5,
      inst_nombre: "TECSUP - Campus Santa Anita"
    },
    rol_resumen: {
      rol_codigo: 3,
      rol_nombre: "Coordinador de Seguridad"
    }
  },
  {
    _id: 15,
    usu_codigo: 15,
    inst_codigo: 1,
    rol_codigo: 4,
    usu_nombres: "Walter Juan",
    usu_apellidos: "Requejo Chaname",
    usu_correo: "wrequejo@upc.edu.pe",
    usu_telefono: "998333401",
    usu_contrasena: "SHA256$demo_hash_15",
    usu_fecha_registro: ISODate("2026-08-01T08:00:00.000Z"),
    usu_estado: "Activo",
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    rol_resumen: {
      rol_codigo: 4,
      rol_nombre: "Administrador Institucional"
    }
  },
  {
    _id: 16,
    usu_codigo: 16,
    inst_codigo: 4,
    rol_codigo: 4,
    usu_nombres: "Patricia",
    usu_apellidos: "Vega Morales",
    usu_correo: "pvega@unfv.edu.pe",
    usu_telefono: "998333402",
    usu_contrasena: "SHA256$demo_hash_16",
    usu_fecha_registro: ISODate("2026-08-02T08:00:00.000Z"),
    usu_estado: "Inactivo",
    institucion_resumen: {
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    rol_resumen: {
      rol_codigo: 4,
      rol_nombre: "Administrador Institucional"
    }
  }
]);

// 14. ubicaciones (12 documentos - Tabla ERD: UBICACION)
db.ubicaciones.insertMany([
  {
    _id: 1,
    ubi_codigo: 1,
    inst_codigo: 1,
    dis_codigo: 1,
    ubi_direccion: "Paradero Primavera - Puerta Principal UPC",
    ubi_latitud: -12.104065,
    ubi_longitud: -76.962903,
    ubi_referencia: "Frente al puente peatonal de Prolongacion Primavera",
    geo: {
      type: "Point",
      coordinates: [-76.962903, -12.104065]
    },
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    distrito_resumen: {
      dis_codigo: 1,
      dis_nombre: "Santiago de Surco"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 3,
        niv_nombre: "Critico",
        mia_nombre: "AlertaRuta SpatioTemporal GNN",
        eva_fecha_hora: ISODate("2026-11-27T00:00:00.000Z"),
        eva_puntaje: 91.4
      },
      {
        eva_codigo: 2,
        niv_nombre: "Critico",
        mia_nombre: "AlertaRuta RiskPredict ML",
        eva_fecha_hora: ISODate("2026-11-05T00:00:00.000Z"),
        eva_puntaje: 88.2
      },
      {
        eva_codigo: 1,
        niv_nombre: "Alto",
        mia_nombre: "Motor Reglas AlertaRuta",
        eva_fecha_hora: ISODate("2026-10-10T00:00:00.000Z"),
        eva_puntaje: 74.5
      }
    ]
  },
  {
    _id: 2,
    ubi_codigo: 2,
    inst_codigo: 1,
    dis_codigo: 1,
    ubi_direccion: "Jr. Alonso de Molina cuadra 16",
    ubi_latitud: -12.10285,
    ubi_longitud: -76.96472,
    ubi_referencia: "Tramo lateral hacia paradero de colectivos, poca luz",
    geo: {
      type: "Point",
      coordinates: [-76.96472, -12.10285]
    },
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    distrito_resumen: {
      dis_codigo: 1,
      dis_nombre: "Santiago de Surco"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 5,
        niv_nombre: "Critico",
        mia_nombre: "AlertaRuta RiskPredict ML",
        eva_fecha_hora: ISODate("2026-11-12T00:00:00.000Z"),
        eva_puntaje: 89.6
      },
      {
        eva_codigo: 4,
        niv_nombre: "Alto",
        mia_nombre: "Motor Reglas AlertaRuta",
        eva_fecha_hora: ISODate("2026-10-15T00:00:00.000Z"),
        eva_puntaje: 79.0
      }
    ]
  },
  {
    _id: 3,
    ubi_codigo: 3,
    inst_codigo: 1,
    dis_codigo: 1,
    ubi_direccion: "Cruce Av. Primavera con Av. Encalada",
    ubi_latitud: -12.10591,
    ubi_longitud: -76.97015,
    ubi_referencia: "Interseccion congestionada en hora punta nocturna",
    geo: {
      type: "Point",
      coordinates: [-76.97015, -12.10591]
    },
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    distrito_resumen: {
      dis_codigo: 1,
      dis_nombre: "Santiago de Surco"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 6,
        niv_nombre: "Medio",
        mia_nombre: "Motor Reglas AlertaRuta",
        eva_fecha_hora: ISODate("2026-10-20T00:00:00.000Z"),
        eva_puntaje: 54.0
      }
    ]
  },
  {
    _id: 4,
    ubi_codigo: 4,
    inst_codigo: 1,
    dis_codigo: 5,
    ubi_direccion: "Av. Raul Ferrero cuadra 11",
    ubi_latitud: -12.09984,
    ubi_longitud: -76.9563,
    ubi_referencia: "Ruta de acceso desde La Molina hacia Monterrico",
    geo: {
      type: "Point",
      coordinates: [-76.9563, -12.09984]
    },
    institucion_resumen: {
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    distrito_resumen: {
      dis_codigo: 5,
      dis_nombre: "La Molina"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 7,
        niv_nombre: "Bajo",
        mia_nombre: "Evaluacion Manual Seguridad",
        eva_fecha_hora: ISODate("2026-10-29T00:00:00.000Z"),
        eva_puntaje: 31.5
      }
    ]
  },
  {
    _id: 5,
    ubi_codigo: 5,
    inst_codigo: 2,
    dis_codigo: 2,
    ubi_direccion: "Av. La Marina cuadra 28 - Paradero UPC",
    ubi_latitud: -12.076712,
    ubi_longitud: -77.093518,
    ubi_referencia: "Salida principal hacia Av. Universitaria",
    geo: {
      type: "Point",
      coordinates: [-77.093518, -12.076712]
    },
    institucion_resumen: {
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    distrito_resumen: {
      dis_codigo: 2,
      dis_nombre: "San Miguel"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 9,
        niv_nombre: "Critico",
        mia_nombre: "AlertaRuta SpatioTemporal GNN",
        eva_fecha_hora: ISODate("2026-11-08T00:00:00.000Z"),
        eva_puntaje: 86.1
      },
      {
        eva_codigo: 8,
        niv_nombre: "Alto",
        mia_nombre: "AlertaRuta RiskPredict ML",
        eva_fecha_hora: ISODate("2026-10-18T00:00:00.000Z"),
        eva_puntaje: 76.8
      }
    ]
  },
  {
    _id: 6,
    ubi_codigo: 6,
    inst_codigo: 2,
    dis_codigo: 2,
    ubi_direccion: "Calle Rafael Escardo cuadra 4",
    ubi_latitud: -12.07795,
    ubi_longitud: -77.09541,
    ubi_referencia: "Vereda estrecha con luminaria intermitente",
    geo: {
      type: "Point",
      coordinates: [-77.09541, -12.07795]
    },
    institucion_resumen: {
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    distrito_resumen: {
      dis_codigo: 2,
      dis_nombre: "San Miguel"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 10,
        niv_nombre: "Alto",
        mia_nombre: "AlertaRuta RiskPredict ML",
        eva_fecha_hora: ISODate("2026-10-25T00:00:00.000Z"),
        eva_puntaje: 71.2
      }
    ]
  },
  {
    _id: 7,
    ubi_codigo: 7,
    inst_codigo: 2,
    dis_codigo: 8,
    ubi_direccion: "Av. Brasil cruce con Av. Javier Prado Oeste",
    ubi_latitud: -12.09142,
    ubi_longitud: -77.06918,
    ubi_referencia: "Paradero intermedio usado por estudiantes de San Miguel",
    geo: {
      type: "Point",
      coordinates: [-77.06918, -12.09142]
    },
    institucion_resumen: {
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    distrito_resumen: {
      dis_codigo: 8,
      dis_nombre: "Magdalena del Mar"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 11,
        niv_nombre: "Medio",
        mia_nombre: "Motor Reglas AlertaRuta",
        eva_fecha_hora: ISODate("2026-11-25T00:00:00.000Z"),
        eva_puntaje: 58.4
      }
    ]
  },
  {
    _id: 8,
    ubi_codigo: 8,
    inst_codigo: 3,
    dis_codigo: 3,
    ubi_direccion: "Av. Alameda San Marcos cuadra 2",
    ubi_latitud: -12.19732,
    ubi_longitud: -77.00894,
    ubi_referencia: "Tramo descampado frente al ingreso vehicular Campus Villa",
    geo: {
      type: "Point",
      coordinates: [-77.00894, -12.19732]
    },
    institucion_resumen: {
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    distrito_resumen: {
      dis_codigo: 3,
      dis_nombre: "Chorrillos"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 13,
        niv_nombre: "Critico",
        mia_nombre: "AlertaRuta SpatioTemporal GNN",
        eva_fecha_hora: ISODate("2026-11-29T00:00:00.000Z"),
        eva_puntaje: 87.5
      },
      {
        eva_codigo: 12,
        niv_nombre: "Alto",
        mia_nombre: "AlertaRuta RiskPredict ML",
        eva_fecha_hora: ISODate("2026-10-30T00:00:00.000Z"),
        eva_puntaje: 81.0
      }
    ]
  },
  {
    _id: 9,
    ubi_codigo: 9,
    inst_codigo: 3,
    dis_codigo: 3,
    ubi_direccion: "Cruce Av. Huaylas con Alameda Sur",
    ubi_latitud: -12.19241,
    ubi_longitud: -77.01285,
    ubi_referencia: "Paradero principal de retorno hacia Chorrillos/Surco",
    geo: {
      type: "Point",
      coordinates: [-77.01285, -12.19241]
    },
    institucion_resumen: {
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    distrito_resumen: {
      dis_codigo: 3,
      dis_nombre: "Chorrillos"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 14,
        niv_nombre: "Medio",
        mia_nombre: "Motor Reglas AlertaRuta",
        eva_fecha_hora: ISODate("2026-11-15T00:00:00.000Z"),
        eva_puntaje: 62.0
      }
    ]
  },
  {
    _id: 10,
    ubi_codigo: 10,
    inst_codigo: 4,
    dis_codigo: 6,
    ubi_direccion: "Av. Colonial cuadra 4 - Paradero UNFV",
    ubi_latitud: -12.04931,
    ubi_longitud: -77.04976,
    ubi_referencia: "Zona comercial de alto transito peatonal",
    geo: {
      type: "Point",
      coordinates: [-77.04976, -12.04931]
    },
    institucion_resumen: {
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    distrito_resumen: {
      dis_codigo: 6,
      dis_nombre: "Brena"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 15,
        niv_nombre: "Alto",
        mia_nombre: "AlertaRuta RiskPredict ML",
        eva_fecha_hora: ISODate("2026-11-30T00:00:00.000Z"),
        eva_puntaje: 73.4
      }
    ]
  },
  {
    _id: 11,
    ubi_codigo: 11,
    inst_codigo: 4,
    dis_codigo: 6,
    ubi_direccion: "Jr. Zorritos cuadra 2",
    ubi_latitud: -12.05089,
    ubi_longitud: -77.04812,
    ubi_referencia: "Calle paralela con veredas deterioradas y poca vigilancia",
    geo: {
      type: "Point",
      coordinates: [-77.04812, -12.05089]
    },
    institucion_resumen: {
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    distrito_resumen: {
      dis_codigo: 6,
      dis_nombre: "Brena"
    },
    ultimas_evaluaciones: []
  },
  {
    _id: 12,
    ubi_codigo: 12,
    inst_codigo: 5,
    dis_codigo: 10,
    ubi_direccion: "Av. Cascanueces cuadra 22 - Acceso TECSUP",
    ubi_latitud: -12.04428,
    ubi_longitud: -76.95264,
    ubi_referencia: "Ingreso norte cercano a zona industrial de Santa Anita",
    geo: {
      type: "Point",
      coordinates: [-76.95264, -12.04428]
    },
    institucion_resumen: {
      inst_codigo: 5,
      inst_nombre: "TECSUP - Campus Santa Anita"
    },
    distrito_resumen: {
      dis_codigo: 10,
      dis_nombre: "Santa Anita"
    },
    ultimas_evaluaciones: [
      {
        eva_codigo: 16,
        niv_nombre: "Medio",
        mia_nombre: "Evaluacion Manual Seguridad",
        eva_fecha_hora: ISODate("2026-11-18T00:00:00.000Z"),
        eva_puntaje: 52.0
      }
    ]
  }
]);

// 15. reportes (24 documentos - Tabla ERD: REPORTE)
db.reportes.insertMany([
  {
    _id: 1,
    rep_codigo: 1,
    usu_codigo: 1,
    tip_codigo: 1,
    ubi_codigo: 2,
    rep_descripcion: "Tres postes apagados consecutivos en Jr. Alonso de Molina al salir de clases nocturnas.",
    rep_fecha_hora: ISODate("2026-10-05T21:15:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 1,
      nombre_completo: "Kenn James Malca Ramirez",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 2,
      ubi_direccion: "Jr. Alonso de Molina cuadra 16",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 42.0,
    evidencias_resumen: [
      {
        evi_codigo: 1,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep01_postes_apagados.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 2,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-06T08:30:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Verificado en ronda matutina; tres postes sin energia."
      },
      {
        seg_codigo: 3,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-06T11:00:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Ticket registrado con Luz del Sur y serenazgo."
      },
      {
        seg_codigo: 4,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-07T15:15:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Alumbrado restablecido temporalmente; caso cerrado."
      }
    ]
  },
  {
    _id: 2,
    rep_codigo: 2,
    usu_codigo: 2,
    tip_codigo: 2,
    ubi_codigo: 1,
    rep_descripcion: "Arrebato de celular a estudiante esperando bus en el paradero de Primavera.",
    rep_fecha_hora: ISODate("2026-10-07T20:40:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 2,
      nombre_completo: "Carlos Zahid Padilla Rosales",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 1,
      ubi_direccion: "Paradero Primavera - Puerta Principal UPC",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 2,
    horas_atencion: 36.0,
    evidencias_resumen: [
      {
        evi_codigo: 2,
        tev_nombre: "Captura de Camara",
        evi_archivo: "/evidencias/2026/10/rep02_camara_primavera.mp4"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 6,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-07T21:20:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Se revisaron camaras exteriores y se tomo declaracion."
      },
      {
        seg_codigo: 7,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-08T09:00:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Se solicito patrullaje permanente a Serenazgo de Surco."
      },
      {
        seg_codigo: 8,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-09T08:40:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Unidad de serenazgo asignada en horario nocturno; cerrado."
      }
    ]
  },
  {
    _id: 3,
    rep_codigo: 3,
    usu_codigo: 3,
    tip_codigo: 4,
    ubi_codigo: 3,
    rep_descripcion: "Vehiculos giran sin respetar el cruce peatonal en Primavera con Encalada.",
    rep_fecha_hora: ISODate("2026-10-09T18:30:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 3,
      nombre_completo: "Gonzalo Eduardo Becerra Cusirramos",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 4,
      tip_nombre: "Cruce peligroso"
    },
    ubicacion_resumen: {
      ubi_codigo: 3,
      ubi_direccion: "Cruce Av. Primavera con Av. Encalada",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 60.0,
    evidencias_resumen: [
      {
        evi_codigo: 3,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep03_cruce_encalada.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 9,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-10-09T18:30:00.000Z"),
        responsable: "Gonzalo Eduardo Becerra Cusirramos",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 10,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-10T09:00:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Inspeccion de cruce realizada en hora punta."
      },
      {
        seg_codigo: 11,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-12T06:30:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Personal de transito apoyo en hora punta; cerrado."
      }
    ]
  },
  {
    _id: 4,
    rep_codigo: 4,
    usu_codigo: 1,
    tip_codigo: 2,
    ubi_codigo: 2,
    rep_descripcion: "Intento de robo a dos alumnos en tramo oscuro de Alonso de Molina.",
    rep_fecha_hora: ISODate("2026-10-12T22:05:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 1,
      nombre_completo: "Kenn James Malca Ramirez",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 2,
      ubi_direccion: "Jr. Alonso de Molina cuadra 16",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 2,
    total_acciones: 2,
    horas_atencion: 50.0,
    evidencias_resumen: [
      {
        evi_codigo: 4,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep04_tramo_oscuro.jpg"
      },
      {
        evi_codigo: 5,
        tev_nombre: "Documento o Denuncia",
        evi_archivo: "/evidencias/2026/10/rep04_denuncia_comisaria.pdf"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 13,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-13T07:45:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Caso priorizado por reincidencia en Jr. Alonso de Molina."
      },
      {
        seg_codigo: 14,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-13T10:30:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Coordinacion con PNP y ronda interna reforzada."
      },
      {
        seg_codigo: 15,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-15T00:05:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Se establecio escolta peatonal a las 22:00; caso cerrado."
      }
    ]
  },
  {
    _id: 5,
    rep_codigo: 5,
    usu_codigo: 2,
    tip_codigo: 1,
    ubi_codigo: 2,
    rep_descripcion: "Persiste falla de alumbrado publico en Jr. Alonso de Molina pese a aviso previo.",
    rep_fecha_hora: ISODate("2026-10-18T21:50:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 2,
      nombre_completo: "Carlos Zahid Padilla Rosales",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 2,
      ubi_direccion: "Jr. Alonso de Molina cuadra 16",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 78.0,
    evidencias_resumen: [
      {
        evi_codigo: 6,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep05_reincidencia_luz.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 17,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-19T09:00:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Confirmada nueva falla en transformador de la cuadra."
      },
      {
        seg_codigo: 18,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-19T14:00:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Reiteracion de reclamo tecnico a Luz del Sur."
      },
      {
        seg_codigo: 19,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-22T03:50:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Cuadrilla tecnica reemplazo luminarias; cerrado."
      }
    ]
  },
  {
    _id: 6,
    rep_codigo: 6,
    usu_codigo: 3,
    tip_codigo: 5,
    ubi_codigo: 1,
    rep_descripcion: "Dos sujetos en motocicleta merodeando el paradero de Primavera durante salida de clases.",
    rep_fecha_hora: ISODate("2026-10-22T21:10:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 3,
      nombre_completo: "Gonzalo Eduardo Becerra Cusirramos",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 5,
      tip_nombre: "Actividad sospechosa"
    },
    ubicacion_resumen: {
      ubi_codigo: 1,
      ubi_direccion: "Paradero Primavera - Puerta Principal UPC",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 24.0,
    evidencias_resumen: [
      {
        evi_codigo: 7,
        tev_nombre: "Video",
        evi_archivo: "/evidencias/2026/10/rep06_moto_sospechosa.mp4"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 20,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-10-22T21:10:00.000Z"),
        responsable: "Gonzalo Eduardo Becerra Cusirramos",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 21,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-22T21:30:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Alerta inmediata a personal en puerta Primavera."
      },
      {
        seg_codigo: 22,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-23T21:10:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Patrullaje disuasivo sin nuevas incidencias; cerrado."
      }
    ]
  },
  {
    _id: 7,
    rep_codigo: 7,
    usu_codigo: 1,
    tip_codigo: 3,
    ubi_codigo: 4,
    rep_descripcion: "Buzon sin tapa y vereda agrietada en Av. Raul Ferrero dificultando paso peatonal.",
    rep_fecha_hora: ISODate("2026-10-25T08:20:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 1,
      nombre_completo: "Kenn James Malca Ramirez",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 3,
      tip_nombre: "Infraestructura danada"
    },
    ubicacion_resumen: {
      ubi_codigo: 4,
      ubi_direccion: "Av. Raul Ferrero cuadra 11",
      dis_nombre: "La Molina",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Atendido",
    franja_horaria: "Manana (06:00-11:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 898.67,
    evidencias_resumen: [
      {
        evi_codigo: 8,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep07_buzon_sin_tapa.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 24,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-25T11:00:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Se coloco cono de advertencia temporal."
      },
      {
        seg_codigo: 25,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-26T09:00:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Derivado a gerencia de obras municipales."
      },
      {
        seg_codigo: 26,
        est_nombre: "Atendido",
        seg_fecha_hora: ISODate("2026-10-28T16:00:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Tapa provisional instalada; pendiente inspeccion final."
      }
    ]
  },
  {
    _id: 8,
    rep_codigo: 8,
    usu_codigo: 2,
    tip_codigo: 2,
    ubi_codigo: 1,
    rep_descripcion: "Robo de mochila en paradero Primavera durante congestion nocturna.",
    rep_fecha_hora: ISODate("2026-11-02T20:55:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 2,
      nombre_completo: "Carlos Zahid Padilla Rosales",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 1,
      ubi_direccion: "Paradero Primavera - Puerta Principal UPC",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 40.0,
    evidencias_resumen: [
      {
        evi_codigo: 9,
        tev_nombre: "Captura de Camara",
        evi_archivo: "/evidencias/2026/11/rep08_cctv_paradero.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 27,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-02T20:55:00.000Z"),
        responsable: "Carlos Zahid Padilla Rosales",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 28,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-03T08:00:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Revision de grabaciones CCTV entregada a PNP."
      },
      {
        seg_codigo: 29,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-11-04T12:55:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "Refuerzo de agente fijo en paradero Primavera; cerrado."
      }
    ]
  },
  {
    _id: 9,
    rep_codigo: 9,
    usu_codigo: 3,
    tip_codigo: 1,
    ubi_codigo: 2,
    rep_descripcion: "Luminaria reparada volvio a fallar dejando oscura la esquina hacia el campus.",
    rep_fecha_hora: ISODate("2026-11-10T21:30:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 3,
      nombre_completo: "Gonzalo Eduardo Becerra Cusirramos",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 2,
      ubi_direccion: "Jr. Alonso de Molina cuadra 16",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "En atencion",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 501.5,
    evidencias_resumen: [
      {
        evi_codigo: 10,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/11/rep09_luminaria_falla.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 30,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-10T21:30:00.000Z"),
        responsable: "Gonzalo Eduardo Becerra Cusirramos",
        seg_observacion: "Reporte ingresado por nueva falla de luminaria."
      },
      {
        seg_codigo: 31,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-11T08:15:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Confirmada reincidencia en el mismo poste."
      },
      {
        seg_codigo: 32,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-11-12T10:00:00.000Z"),
        responsable: "Javier Dioses Salazar",
        seg_observacion: "En espera de cuadrilla definitiva de Luz del Sur."
      }
    ]
  },
  {
    _id: 10,
    rep_codigo: 10,
    usu_codigo: 1,
    tip_codigo: 5,
    ubi_codigo: 1,
    rep_descripcion: "Persona sospechosa fotografiando horarios de salida de estudiantes en puente peatonal.",
    rep_fecha_hora: ISODate("2026-11-26T19:45:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 1,
      nombre_completo: "Kenn James Malca Ramirez",
      inst_nombre: "UPC - Campus Monterrico"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 5,
      tip_nombre: "Actividad sospechosa"
    },
    ubicacion_resumen: {
      ubi_codigo: 1,
      ubi_direccion: "Paradero Primavera - Puerta Principal UPC",
      dis_nombre: "Santiago de Surco",
      inst_codigo: 1,
      inst_nombre: "UPC - Campus Monterrico"
    },
    estado_actual: "En revision",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 0,
    horas_atencion: 119.25,
    evidencias_resumen: [
      {
        evi_codigo: 11,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/11/rep10_puente_primavera.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 33,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-26T19:45:00.000Z"),
        responsable: "Kenn James Malca Ramirez",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 34,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-27T09:00:00.000Z"),
        responsable: "Andy Anaya Avila",
        seg_observacion: "Revisando grabaciones de camaras del puente peatonal."
      }
    ]
  },
  {
    _id: 11,
    rep_codigo: 11,
    usu_codigo: 4,
    tip_codigo: 2,
    ubi_codigo: 5,
    rep_descripcion: "Hurto de celular al abordar corredor rojo en Av. La Marina cuadra 28.",
    rep_fecha_hora: ISODate("2026-10-06T19:20:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 4,
      nombre_completo: "Joseph Smith Ponce Galarza",
      inst_nombre: "UPC - Campus San Miguel"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 5,
      ubi_direccion: "Av. La Marina cuadra 28 - Paradero UPC",
      dis_nombre: "San Miguel",
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 30.0,
    evidencias_resumen: [
      {
        evi_codigo: 12,
        tev_nombre: "Captura de Camara",
        evi_archivo: "/evidencias/2026/10/rep11_cctv_lamarina.mp4"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 35,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-10-06T19:20:00.000Z"),
        responsable: "Joseph Smith Ponce Galarza",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 36,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-06T20:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Verificacion CCTV de salida Av. La Marina."
      },
      {
        seg_codigo: 37,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-08T01:20:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Serenazgo San Miguel asigno patrulla fija; cerrado."
      }
    ]
  },
  {
    _id: 12,
    rep_codigo: 12,
    usu_codigo: 5,
    tip_codigo: 1,
    ubi_codigo: 6,
    rep_descripcion: "Calle Rafael Escardo completamente oscura desde las 7 pm por farola danada.",
    rep_fecha_hora: ISODate("2026-10-10T20:10:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 5,
      nombre_completo: "Sebastian Nunez Huamanyalli",
      inst_nombre: "UPC - Campus San Miguel"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 6,
      ubi_direccion: "Calle Rafael Escardo cuadra 4",
      dis_nombre: "San Miguel",
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 66.0,
    evidencias_resumen: [
      {
        evi_codigo: 13,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep12_escardo_oscura.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 39,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-11T08:30:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Inspeccion en Calle Rafael Escardo realizada."
      },
      {
        seg_codigo: 40,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-11T11:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Reportado a municipalidad y empresa electrica."
      },
      {
        seg_codigo: 41,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-13T14:10:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Farola reemplazada; iluminacion normalizada."
      }
    ]
  },
  {
    _id: 13,
    rep_codigo: 13,
    usu_codigo: 4,
    tip_codigo: 4,
    ubi_codigo: 5,
    rep_descripcion: "Autos invaden crucero peatonal frente a la salida de UPC San Miguel.",
    rep_fecha_hora: ISODate("2026-10-15T13:15:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 4,
      nombre_completo: "Joseph Smith Ponce Galarza",
      inst_nombre: "UPC - Campus San Miguel"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 4,
      tip_nombre: "Cruce peligroso"
    },
    ubicacion_resumen: {
      ubi_codigo: 5,
      ubi_direccion: "Av. La Marina cuadra 28 - Paradero UPC",
      dis_nombre: "San Miguel",
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Tarde (12:00-17:59)",
    total_evidencias: 1,
    total_acciones: 0,
    horas_atencion: 28.0,
    evidencias_resumen: [
      {
        evi_codigo: 14,
        tev_nombre: "Video",
        evi_archivo: "/evidencias/2026/10/rep13_cruce_lamarina.mp4"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 42,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-10-15T13:15:00.000Z"),
        responsable: "Joseph Smith Ponce Galarza",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 43,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-15T15:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Confirmada congestion vehicular en cruce peatonal."
      },
      {
        seg_codigo: 44,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-16T17:15:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Se coordino apoyo vial en hora de salida; cerrado."
      }
    ]
  },
  {
    _id: 14,
    rep_codigo: 14,
    usu_codigo: 5,
    tip_codigo: 6,
    ubi_codigo: 6,
    rep_descripcion: "Incidente de acoso verbal a estudiante en Calle Rafael Escardo camino al paradero.",
    rep_fecha_hora: ISODate("2026-10-20T21:40:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 5,
      nombre_completo: "Sebastian Nunez Huamanyalli",
      inst_nombre: "UPC - Campus San Miguel"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 6,
      tip_nombre: "Acoso callejero"
    },
    ubicacion_resumen: {
      ubi_codigo: 6,
      ubi_direccion: "Calle Rafael Escardo cuadra 4",
      dis_nombre: "San Miguel",
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 0,
    total_acciones: 1,
    horas_atencion: 20.0,
    evidencias_resumen: [],
    ultimos_seguimientos: [
      {
        seg_codigo: 45,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-10-20T21:40:00.000Z"),
        responsable: "Sebastian Nunez Huamanyalli",
        seg_observacion: "Reporte ingresado por estudiante."
      },
      {
        seg_codigo: 46,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-20T22:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Atencion inmediata y acompanamiento a la estudiante."
      },
      {
        seg_codigo: 47,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-21T17:40:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Se implemento ronda peatonal nocturna; caso cerrado."
      }
    ]
  },
  {
    _id: 15,
    rep_codigo: 15,
    usu_codigo: 4,
    tip_codigo: 2,
    ubi_codigo: 5,
    rep_descripcion: "Segundo arrebato reportado esta semana en paradero de Av. La Marina.",
    rep_fecha_hora: ISODate("2026-11-05T20:25:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 4,
      nombre_completo: "Joseph Smith Ponce Galarza",
      inst_nombre: "UPC - Campus San Miguel"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 5,
      ubi_direccion: "Av. La Marina cuadra 28 - Paradero UPC",
      dis_nombre: "San Miguel",
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    estado_actual: "Atendido",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 622.58,
    evidencias_resumen: [
      {
        evi_codigo: 15,
        tev_nombre: "Documento o Denuncia",
        evi_archivo: "/evidencias/2026/11/rep15_parte_serenazgo.pdf"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 49,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-05T21:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Revision de evidencia y parte de serenazgo."
      },
      {
        seg_codigo: 50,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-11-06T10:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Coordinacion con PNP San Miguel para operativo."
      },
      {
        seg_codigo: 51,
        est_nombre: "Atendido",
        seg_fecha_hora: ISODate("2026-11-07T18:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Operativo preventivo ejecutado; en evaluacion de cierre."
      }
    ]
  },
  {
    _id: 16,
    rep_codigo: 16,
    usu_codigo: 5,
    tip_codigo: 5,
    ubi_codigo: 7,
    rep_descripcion: "Grupo sospechoso merodeando paradero de Av. Brasil en horario de madrugada.",
    rep_fecha_hora: ISODate("2026-11-24T05:30:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 5,
      nombre_completo: "Sebastian Nunez Huamanyalli",
      inst_nombre: "UPC - Campus San Miguel"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 5,
      tip_nombre: "Actividad sospechosa"
    },
    ubicacion_resumen: {
      ubi_codigo: 7,
      ubi_direccion: "Av. Brasil cruce con Av. Javier Prado Oeste",
      dis_nombre: "Magdalena del Mar",
      inst_codigo: 2,
      inst_nombre: "UPC - Campus San Miguel"
    },
    estado_actual: "En atencion",
    franja_horaria: "Madrugada (00:00-05:59)",
    total_evidencias: 0,
    total_acciones: 0,
    horas_atencion: 181.5,
    evidencias_resumen: [],
    ultimos_seguimientos: [
      {
        seg_codigo: 52,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-24T05:30:00.000Z"),
        responsable: "Sebastian Nunez Huamanyalli",
        seg_observacion: "Reporte ingresado en horario de madrugada."
      },
      {
        seg_codigo: 53,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-24T08:00:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Alerta compartida con serenazgo del sector."
      },
      {
        seg_codigo: 54,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-11-25T09:30:00.000Z"),
        responsable: "Denzel Patrick Pardo Tisnado",
        seg_observacion: "Monitoreo continuo en horario de 05:00 a 07:00."
      }
    ]
  },
  {
    _id: 17,
    rep_codigo: 17,
    usu_codigo: 6,
    tip_codigo: 1,
    ubi_codigo: 8,
    rep_descripcion: "Tramo sin iluminacion en Av. Alameda San Marcos frente al ingreso vehicular.",
    rep_fecha_hora: ISODate("2026-10-11T21:00:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 6,
      nombre_completo: "Marcelo Stefano Garcia Dioses",
      inst_nombre: "UPC - Campus Villa"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 8,
      ubi_direccion: "Av. Alameda San Marcos cuadra 2",
      dis_nombre: "Chorrillos",
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 84.0,
    evidencias_resumen: [
      {
        evi_codigo: 16,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep17_alameda_oscura.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 56,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-12T08:00:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Confirmada oscuridad en tramo Alameda San Marcos."
      },
      {
        seg_codigo: 57,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-12T13:00:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Gestion con Luz del Sur y Serenazgo de Chorrillos."
      },
      {
        seg_codigo: 58,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-15T09:00:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Reflector temporal instalado por campus; cerrado."
      }
    ]
  },
  {
    _id: 18,
    rep_codigo: 18,
    usu_codigo: 6,
    tip_codigo: 2,
    ubi_codigo: 8,
    rep_descripcion: "Asalto al paso a estudiante caminando hacia paradero de Alameda Sur.",
    rep_fecha_hora: ISODate("2026-10-28T21:35:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 6,
      nombre_completo: "Marcelo Stefano Garcia Dioses",
      inst_nombre: "UPC - Campus Villa"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 8,
      ubi_direccion: "Av. Alameda San Marcos cuadra 2",
      dis_nombre: "Chorrillos",
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 45.0,
    evidencias_resumen: [
      {
        evi_codigo: 17,
        tev_nombre: "Documento o Denuncia",
        evi_archivo: "/evidencias/2026/10/rep18_denuncia_villa.pdf"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 60,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-29T07:30:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Contacto con estudiante y revision de perimetro."
      },
      {
        seg_codigo: 61,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-29T12:00:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Coordinacion con comisaria de Villa."
      },
      {
        seg_codigo: 62,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-30T18:35:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Patrullaje conjunto establecido en salidas nocturnas."
      }
    ]
  },
  {
    _id: 19,
    rep_codigo: 19,
    usu_codigo: 6,
    tip_codigo: 4,
    ubi_codigo: 9,
    rep_descripcion: "Falta semaforo operativo en cruce Huaylas con Alameda Sur, riesgo de atropello.",
    rep_fecha_hora: ISODate("2026-11-12T07:45:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 6,
      nombre_completo: "Marcelo Stefano Garcia Dioses",
      inst_nombre: "UPC - Campus Villa"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 4,
      tip_nombre: "Cruce peligroso"
    },
    ubicacion_resumen: {
      ubi_codigo: 9,
      ubi_direccion: "Cruce Av. Huaylas con Alameda Sur",
      dis_nombre: "Chorrillos",
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    estado_actual: "En atencion",
    franja_horaria: "Manana (06:00-11:59)",
    total_evidencias: 0,
    total_acciones: 0,
    horas_atencion: 467.25,
    evidencias_resumen: [],
    ultimos_seguimientos: [
      {
        seg_codigo: 63,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-12T07:45:00.000Z"),
        responsable: "Marcelo Stefano Garcia Dioses",
        seg_observacion: "Reporte ingresado por semaforo inoperativo."
      },
      {
        seg_codigo: 64,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-12T10:30:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Verificado en campo; riesgo alto para peatones."
      },
      {
        seg_codigo: 65,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-11-13T09:00:00.000Z"),
        responsable: "Cesar Jeremy Alfaro Anaya",
        seg_observacion: "Oficio enviado a municipalidad de Chorrillos."
      }
    ]
  },
  {
    _id: 20,
    rep_codigo: 20,
    usu_codigo: 6,
    tip_codigo: 1,
    ubi_codigo: 8,
    rep_descripcion: "Zona descampada de Alameda San Marcos sigue sin luz artificial en la noche.",
    rep_fecha_hora: ISODate("2026-11-28T20:15:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 6,
      nombre_completo: "Marcelo Stefano Garcia Dioses",
      inst_nombre: "UPC - Campus Villa"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 8,
      ubi_direccion: "Av. Alameda San Marcos cuadra 2",
      dis_nombre: "Chorrillos",
      inst_codigo: 3,
      inst_nombre: "UPC - Campus Villa"
    },
    estado_actual: "Registrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 0,
    total_acciones: 0,
    horas_atencion: 70.75,
    evidencias_resumen: [],
    ultimos_seguimientos: [
      {
        seg_codigo: 66,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-28T20:15:00.000Z"),
        responsable: "Marcelo Stefano Garcia Dioses",
        seg_observacion: "Reporte ingresado por estudiante; pendiente de revision."
      }
    ]
  },
  {
    _id: 21,
    rep_codigo: 21,
    usu_codigo: 7,
    tip_codigo: 3,
    ubi_codigo: 11,
    rep_descripcion: "Veredas rotas y desmonte obstruyendo el paso en Jr. Zorritos cuadra 2.",
    rep_fecha_hora: ISODate("2026-10-14T09:30:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 7,
      nombre_completo: "Jaime Flores Quispe",
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 3,
      tip_nombre: "Infraestructura danada"
    },
    ubicacion_resumen: {
      ubi_codigo: 11,
      ubi_direccion: "Jr. Zorritos cuadra 2",
      dis_nombre: "Brena",
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    estado_actual: "Cerrado",
    franja_horaria: "Manana (06:00-11:59)",
    total_evidencias: 1,
    total_acciones: 1,
    horas_atencion: 96.0,
    evidencias_resumen: [
      {
        evi_codigo: 18,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/10/rep21_vereda_zorritos.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 68,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-10-14T14:00:00.000Z"),
        responsable: "Luis Alberto Rojas Mendoza",
        seg_observacion: "Inspeccion de vereda y registro fotografico."
      },
      {
        seg_codigo: 69,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-10-15T10:00:00.000Z"),
        responsable: "Luis Alberto Rojas Mendoza",
        seg_observacion: "Solicitud de retiro de desmonte a Municipalidad de Brena."
      },
      {
        seg_codigo: 70,
        est_nombre: "Cerrado",
        seg_fecha_hora: ISODate("2026-10-18T09:30:00.000Z"),
        responsable: "Luis Alberto Rojas Mendoza",
        seg_observacion: "Desmonte retirado y paso habilitado; cerrado."
      }
    ]
  },
  {
    _id: 22,
    rep_codigo: 22,
    usu_codigo: 7,
    tip_codigo: 2,
    ubi_codigo: 10,
    rep_descripcion: "Robo de bicicleta estacionada cerca del paradero de Av. Colonial.",
    rep_fecha_hora: ISODate("2026-11-01T17:40:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 7,
      nombre_completo: "Jaime Flores Quispe",
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 2,
      tip_nombre: "Robo o hurto"
    },
    ubicacion_resumen: {
      ubi_codigo: 10,
      ubi_direccion: "Av. Colonial cuadra 4 - Paradero UNFV",
      dis_nombre: "Brena",
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    estado_actual: "En atencion",
    franja_horaria: "Tarde (12:00-17:59)",
    total_evidencias: 1,
    total_acciones: 0,
    horas_atencion: 721.33,
    evidencias_resumen: [
      {
        evi_codigo: 19,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/11/rep22_zona_bicicleta.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 71,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-01T17:40:00.000Z"),
        responsable: "Jaime Flores Quispe",
        seg_observacion: "Reporte ingresado por robo de bicicleta."
      },
      {
        seg_codigo: 72,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-02T08:30:00.000Z"),
        responsable: "Luis Alberto Rojas Mendoza",
        seg_observacion: "Revision de camaras de acceso principal."
      },
      {
        seg_codigo: 73,
        est_nombre: "En atencion",
        seg_fecha_hora: ISODate("2026-11-03T11:00:00.000Z"),
        responsable: "Luis Alberto Rojas Mendoza",
        seg_observacion: "Denuncia derivada a PNP del sector."
      }
    ]
  },
  {
    _id: 23,
    rep_codigo: 23,
    usu_codigo: 7,
    tip_codigo: 5,
    ubi_codigo: 10,
    rep_descripcion: "Presencia de sujetos sospechosos en puerta secundaria durante turno noche.",
    rep_fecha_hora: ISODate("2026-11-29T21:00:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 7,
      nombre_completo: "Jaime Flores Quispe",
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 5,
      tip_nombre: "Actividad sospechosa"
    },
    ubicacion_resumen: {
      ubi_codigo: 10,
      ubi_direccion: "Av. Colonial cuadra 4 - Paradero UNFV",
      dis_nombre: "Brena",
      inst_codigo: 4,
      inst_nombre: "Universidad Nacional Federico Villarreal"
    },
    estado_actual: "Registrado",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 0,
    total_acciones: 0,
    horas_atencion: 46.0,
    evidencias_resumen: [],
    ultimos_seguimientos: [
      {
        seg_codigo: 74,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-29T21:00:00.000Z"),
        responsable: "Jaime Flores Quispe",
        seg_observacion: "Reporte ingresado por estudiante; pendiente de revision."
      }
    ]
  },
  {
    _id: 24,
    rep_codigo: 24,
    usu_codigo: 8,
    tip_codigo: 1,
    ubi_codigo: 12,
    rep_descripcion: "Acceso norte de Av. Cascanueces con iluminacion deficiente y poca presencia policial.",
    rep_fecha_hora: ISODate("2026-11-15T22:10:00.000Z"),
    rep_activo: true,
    autor_resumen: {
      usu_codigo: 8,
      nombre_completo: "Tristan Garcia Paredes",
      inst_nombre: "TECSUP - Campus Santa Anita"
    },
    tipo_riesgo_resumen: {
      tip_codigo: 1,
      tip_nombre: "Falta de iluminacion"
    },
    ubicacion_resumen: {
      ubi_codigo: 12,
      ubi_direccion: "Av. Cascanueces cuadra 22 - Acceso TECSUP",
      dis_nombre: "Santa Anita",
      inst_codigo: 5,
      inst_nombre: "TECSUP - Campus Santa Anita"
    },
    estado_actual: "En revision",
    franja_horaria: "Noche (18:00-23:59)",
    total_evidencias: 1,
    total_acciones: 0,
    horas_atencion: 380.83,
    evidencias_resumen: [
      {
        evi_codigo: 20,
        tev_nombre: "Fotografia",
        evi_archivo: "/evidencias/2026/11/rep24_cascanueces_noche.jpg"
      }
    ],
    ultimos_seguimientos: [
      {
        seg_codigo: 75,
        est_nombre: "Registrado",
        seg_fecha_hora: ISODate("2026-11-15T22:10:00.000Z"),
        responsable: "Tristan Garcia Paredes",
        seg_observacion: "Reporte ingresado por estudiante TECSUP."
      },
      {
        seg_codigo: 76,
        est_nombre: "En revision",
        seg_fecha_hora: ISODate("2026-11-16T09:00:00.000Z"),
        responsable: "Rosa Elena Caceres Navarro",
        seg_observacion: "Evaluacion inicial de iluminacion en Av. Cascanueces."
      }
    ]
  }
]);

// 16. evidencias (20 documentos - Tabla ERD: EVIDENCIA)
db.evidencias.insertMany([
  {
    _id: 1,
    evi_codigo: 1,
    rep_codigo: 1,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep01_postes_apagados.jpg",
    evi_descripcion: "Foto de postes apagados en Jr. Alonso de Molina",
    evi_fecha_hora: ISODate("2026-10-05T21:16:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 2,
    evi_codigo: 2,
    rep_codigo: 2,
    tev_codigo: 3,
    evi_archivo: "/evidencias/2026/10/rep02_camara_primavera.mp4",
    evi_descripcion: "Captura CCTV de ingreso principal UPC Monterrico",
    evi_fecha_hora: ISODate("2026-10-07T21:30:00.000Z"),
    tipo_evidencia_nombre: "Captura de Camara"
  },
  {
    _id: 3,
    evi_codigo: 3,
    rep_codigo: 3,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep03_cruce_encalada.jpg",
    evi_descripcion: "Fotografia de congestion y falta de pase peatonal",
    evi_fecha_hora: ISODate("2026-10-09T18:32:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 4,
    evi_codigo: 4,
    rep_codigo: 4,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep04_tramo_oscuro.jpg",
    evi_descripcion: "Foto nocturna del tramo sin visibilidad",
    evi_fecha_hora: ISODate("2026-10-12T22:08:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 5,
    evi_codigo: 5,
    rep_codigo: 4,
    tev_codigo: 4,
    evi_archivo: "/evidencias/2026/10/rep04_denuncia_comisaria.pdf",
    evi_descripcion: "Copia de denuncia policial preventiva",
    evi_fecha_hora: ISODate("2026-10-13T10:00:00.000Z"),
    tipo_evidencia_nombre: "Documento o Denuncia"
  },
  {
    _id: 6,
    evi_codigo: 6,
    rep_codigo: 5,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep05_reincidencia_luz.jpg",
    evi_descripcion: "Segunda evidencia de alumbrado averiado",
    evi_fecha_hora: ISODate("2026-10-18T21:52:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 7,
    evi_codigo: 7,
    rep_codigo: 6,
    tev_codigo: 2,
    evi_archivo: "/evidencias/2026/10/rep06_moto_sospechosa.mp4",
    evi_descripcion: "Video corto de moto circulando lento en paradero",
    evi_fecha_hora: ISODate("2026-10-22T21:12:00.000Z"),
    tipo_evidencia_nombre: "Video"
  },
  {
    _id: 8,
    evi_codigo: 8,
    rep_codigo: 7,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep07_buzon_sin_tapa.jpg",
    evi_descripcion: "Fotografia del buzon abierto en vereda",
    evi_fecha_hora: ISODate("2026-10-25T08:22:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 9,
    evi_codigo: 9,
    rep_codigo: 8,
    tev_codigo: 3,
    evi_archivo: "/evidencias/2026/11/rep08_cctv_paradero.jpg",
    evi_descripcion: "Fotograma CCTV del momento del hurto",
    evi_fecha_hora: ISODate("2026-11-02T22:00:00.000Z"),
    tipo_evidencia_nombre: "Captura de Camara"
  },
  {
    _id: 10,
    evi_codigo: 10,
    rep_codigo: 9,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/11/rep09_luminaria_falla.jpg",
    evi_descripcion: "Foto de luminaria nuevamente fuera de servicio",
    evi_fecha_hora: ISODate("2026-11-10T21:33:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 11,
    evi_codigo: 11,
    rep_codigo: 10,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/11/rep10_puente_primavera.jpg",
    evi_descripcion: "Ubicacion exacta en puente peatonal",
    evi_fecha_hora: ISODate("2026-11-26T19:48:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 12,
    evi_codigo: 12,
    rep_codigo: 11,
    tev_codigo: 3,
    evi_archivo: "/evidencias/2026/10/rep11_cctv_lamarina.mp4",
    evi_descripcion: "Grabacion de camara exterior Av. La Marina",
    evi_fecha_hora: ISODate("2026-10-06T20:15:00.000Z"),
    tipo_evidencia_nombre: "Captura de Camara"
  },
  {
    _id: 13,
    evi_codigo: 13,
    rep_codigo: 12,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep12_escardo_oscura.jpg",
    evi_descripcion: "Foto de calle Rafael Escardo sin luz",
    evi_fecha_hora: ISODate("2026-10-10T20:12:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 14,
    evi_codigo: 14,
    rep_codigo: 13,
    tev_codigo: 2,
    evi_archivo: "/evidencias/2026/10/rep13_cruce_lamarina.mp4",
    evi_descripcion: "Video de autos sin respetar semaforo",
    evi_fecha_hora: ISODate("2026-10-15T13:18:00.000Z"),
    tipo_evidencia_nombre: "Video"
  },
  {
    _id: 15,
    evi_codigo: 15,
    rep_codigo: 15,
    tev_codigo: 4,
    evi_archivo: "/evidencias/2026/11/rep15_parte_serenazgo.pdf",
    evi_descripcion: "Parte de ocurrencia emitido por Serenazgo",
    evi_fecha_hora: ISODate("2026-11-06T09:00:00.000Z"),
    tipo_evidencia_nombre: "Documento o Denuncia"
  },
  {
    _id: 16,
    evi_codigo: 16,
    rep_codigo: 17,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep17_alameda_oscura.jpg",
    evi_descripcion: "Foto nocturna del ingreso Campus Villa",
    evi_fecha_hora: ISODate("2026-10-11T21:05:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 17,
    evi_codigo: 17,
    rep_codigo: 18,
    tev_codigo: 4,
    evi_archivo: "/evidencias/2026/10/rep18_denuncia_villa.pdf",
    evi_descripcion: "Denuncia registrada en comisaria de Villa",
    evi_fecha_hora: ISODate("2026-10-29T11:20:00.000Z"),
    tipo_evidencia_nombre: "Documento o Denuncia"
  },
  {
    _id: 18,
    evi_codigo: 18,
    rep_codigo: 21,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/10/rep21_vereda_zorritos.jpg",
    evi_descripcion: "Foto de vereda rota y desmonte en Jr. Zorritos",
    evi_fecha_hora: ISODate("2026-10-14T09:35:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 19,
    evi_codigo: 19,
    rep_codigo: 22,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/11/rep22_zona_bicicleta.jpg",
    evi_descripcion: "Foto del punto donde fue sustraida la bicicleta",
    evi_fecha_hora: ISODate("2026-11-01T17:45:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  },
  {
    _id: 20,
    evi_codigo: 20,
    rep_codigo: 24,
    tev_codigo: 1,
    evi_archivo: "/evidencias/2026/11/rep24_cascanueces_noche.jpg",
    evi_descripcion: "Foto de acceso norte TECSUP en horario nocturno",
    evi_fecha_hora: ISODate("2026-11-15T22:15:00.000Z"),
    tipo_evidencia_nombre: "Fotografia"
  }
]);

// 17. seguimientos (76 documentos - Tabla ERD: SEGUIMIENTO)
db.seguimientos.insertMany([
  {
    _id: 1,
    seg_codigo: 1,
    rep_codigo: 1,
    usu_codigo: 1,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-05T21:15:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Kenn James Malca Ramirez"
  },
  {
    _id: 2,
    seg_codigo: 2,
    rep_codigo: 1,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-06T08:30:00.000Z"),
    seg_observacion: "Verificado en ronda matutina; tres postes sin energia.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 3,
    seg_codigo: 3,
    rep_codigo: 1,
    usu_codigo: 13,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-06T11:00:00.000Z"),
    seg_observacion: "Ticket registrado con Luz del Sur y serenazgo.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 4,
    seg_codigo: 4,
    rep_codigo: 1,
    usu_codigo: 13,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-07T15:15:00.000Z"),
    seg_observacion: "Alumbrado restablecido temporalmente; caso cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 5,
    seg_codigo: 5,
    rep_codigo: 2,
    usu_codigo: 2,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-07T20:40:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Carlos Zahid Padilla Rosales"
  },
  {
    _id: 6,
    seg_codigo: 6,
    rep_codigo: 2,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-07T21:20:00.000Z"),
    seg_observacion: "Se revisaron camaras exteriores y se tomo declaracion.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 7,
    seg_codigo: 7,
    rep_codigo: 2,
    usu_codigo: 13,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-08T09:00:00.000Z"),
    seg_observacion: "Se solicito patrullaje permanente a Serenazgo de Surco.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 8,
    seg_codigo: 8,
    rep_codigo: 2,
    usu_codigo: 13,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-09T08:40:00.000Z"),
    seg_observacion: "Unidad de serenazgo asignada en horario nocturno; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 9,
    seg_codigo: 9,
    rep_codigo: 3,
    usu_codigo: 3,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-09T18:30:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Gonzalo Eduardo Becerra Cusirramos"
  },
  {
    _id: 10,
    seg_codigo: 10,
    rep_codigo: 3,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-10T09:00:00.000Z"),
    seg_observacion: "Inspeccion de cruce realizada en hora punta.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 11,
    seg_codigo: 11,
    rep_codigo: 3,
    usu_codigo: 13,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-12T06:30:00.000Z"),
    seg_observacion: "Personal de transito apoyo en hora punta; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 12,
    seg_codigo: 12,
    rep_codigo: 4,
    usu_codigo: 1,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-12T22:05:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Kenn James Malca Ramirez"
  },
  {
    _id: 13,
    seg_codigo: 13,
    rep_codigo: 4,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-13T07:45:00.000Z"),
    seg_observacion: "Caso priorizado por reincidencia en Jr. Alonso de Molina.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 14,
    seg_codigo: 14,
    rep_codigo: 4,
    usu_codigo: 13,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-13T10:30:00.000Z"),
    seg_observacion: "Coordinacion con PNP y ronda interna reforzada.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 15,
    seg_codigo: 15,
    rep_codigo: 4,
    usu_codigo: 13,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-15T00:05:00.000Z"),
    seg_observacion: "Se establecio escolta peatonal a las 22:00; caso cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 16,
    seg_codigo: 16,
    rep_codigo: 5,
    usu_codigo: 2,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-18T21:50:00.000Z"),
    seg_observacion: "Reporte ingresado por reincidencia de alumbrado.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Carlos Zahid Padilla Rosales"
  },
  {
    _id: 17,
    seg_codigo: 17,
    rep_codigo: 5,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-19T09:00:00.000Z"),
    seg_observacion: "Confirmada nueva falla en transformador de la cuadra.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 18,
    seg_codigo: 18,
    rep_codigo: 5,
    usu_codigo: 13,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-19T14:00:00.000Z"),
    seg_observacion: "Reiteracion de reclamo tecnico a Luz del Sur.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 19,
    seg_codigo: 19,
    rep_codigo: 5,
    usu_codigo: 13,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-22T03:50:00.000Z"),
    seg_observacion: "Cuadrilla tecnica reemplazo luminarias; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 20,
    seg_codigo: 20,
    rep_codigo: 6,
    usu_codigo: 3,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-22T21:10:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Gonzalo Eduardo Becerra Cusirramos"
  },
  {
    _id: 21,
    seg_codigo: 21,
    rep_codigo: 6,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-22T21:30:00.000Z"),
    seg_observacion: "Alerta inmediata a personal en puerta Primavera.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 22,
    seg_codigo: 22,
    rep_codigo: 6,
    usu_codigo: 9,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-23T21:10:00.000Z"),
    seg_observacion: "Patrullaje disuasivo sin nuevas incidencias; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 23,
    seg_codigo: 23,
    rep_codigo: 7,
    usu_codigo: 1,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-25T08:20:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Kenn James Malca Ramirez"
  },
  {
    _id: 24,
    seg_codigo: 24,
    rep_codigo: 7,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-25T11:00:00.000Z"),
    seg_observacion: "Se coloco cono de advertencia temporal.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 25,
    seg_codigo: 25,
    rep_codigo: 7,
    usu_codigo: 13,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-26T09:00:00.000Z"),
    seg_observacion: "Derivado a gerencia de obras municipales.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 26,
    seg_codigo: 26,
    rep_codigo: 7,
    usu_codigo: 13,
    est_codigo: 4,
    seg_fecha_hora: ISODate("2026-10-28T16:00:00.000Z"),
    seg_observacion: "Tapa provisional instalada; pendiente inspeccion final.",
    estado_nombre: "Atendido",
    est_orden: 4,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 27,
    seg_codigo: 27,
    rep_codigo: 8,
    usu_codigo: 2,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-02T20:55:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Carlos Zahid Padilla Rosales"
  },
  {
    _id: 28,
    seg_codigo: 28,
    rep_codigo: 8,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-03T08:00:00.000Z"),
    seg_observacion: "Revision de grabaciones CCTV entregada a PNP.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 29,
    seg_codigo: 29,
    rep_codigo: 8,
    usu_codigo: 13,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-11-04T12:55:00.000Z"),
    seg_observacion: "Refuerzo de agente fijo en paradero Primavera; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 30,
    seg_codigo: 30,
    rep_codigo: 9,
    usu_codigo: 3,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-10T21:30:00.000Z"),
    seg_observacion: "Reporte ingresado por nueva falla de luminaria.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Gonzalo Eduardo Becerra Cusirramos"
  },
  {
    _id: 31,
    seg_codigo: 31,
    rep_codigo: 9,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-11T08:15:00.000Z"),
    seg_observacion: "Confirmada reincidencia en el mismo poste.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 32,
    seg_codigo: 32,
    rep_codigo: 9,
    usu_codigo: 13,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-11-12T10:00:00.000Z"),
    seg_observacion: "En espera de cuadrilla definitiva de Luz del Sur.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Javier Dioses Salazar"
  },
  {
    _id: 33,
    seg_codigo: 33,
    rep_codigo: 10,
    usu_codigo: 1,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-26T19:45:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Kenn James Malca Ramirez"
  },
  {
    _id: 34,
    seg_codigo: 34,
    rep_codigo: 10,
    usu_codigo: 9,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-27T09:00:00.000Z"),
    seg_observacion: "Revisando grabaciones de camaras del puente peatonal.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Andy Anaya Avila"
  },
  {
    _id: 35,
    seg_codigo: 35,
    rep_codigo: 11,
    usu_codigo: 4,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-06T19:20:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Joseph Smith Ponce Galarza"
  },
  {
    _id: 36,
    seg_codigo: 36,
    rep_codigo: 11,
    usu_codigo: 10,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-06T20:00:00.000Z"),
    seg_observacion: "Verificacion CCTV de salida Av. La Marina.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 37,
    seg_codigo: 37,
    rep_codigo: 11,
    usu_codigo: 10,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-08T01:20:00.000Z"),
    seg_observacion: "Serenazgo San Miguel asigno patrulla fija; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 38,
    seg_codigo: 38,
    rep_codigo: 12,
    usu_codigo: 5,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-10T20:10:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Sebastian Nunez Huamanyalli"
  },
  {
    _id: 39,
    seg_codigo: 39,
    rep_codigo: 12,
    usu_codigo: 10,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-11T08:30:00.000Z"),
    seg_observacion: "Inspeccion en Calle Rafael Escardo realizada.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 40,
    seg_codigo: 40,
    rep_codigo: 12,
    usu_codigo: 10,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-11T11:00:00.000Z"),
    seg_observacion: "Reportado a municipalidad y empresa electrica.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 41,
    seg_codigo: 41,
    rep_codigo: 12,
    usu_codigo: 10,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-13T14:10:00.000Z"),
    seg_observacion: "Farola reemplazada; iluminacion normalizada.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 42,
    seg_codigo: 42,
    rep_codigo: 13,
    usu_codigo: 4,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-15T13:15:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Joseph Smith Ponce Galarza"
  },
  {
    _id: 43,
    seg_codigo: 43,
    rep_codigo: 13,
    usu_codigo: 10,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-15T15:00:00.000Z"),
    seg_observacion: "Confirmada congestion vehicular en cruce peatonal.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 44,
    seg_codigo: 44,
    rep_codigo: 13,
    usu_codigo: 10,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-16T17:15:00.000Z"),
    seg_observacion: "Se coordino apoyo vial en hora de salida; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 45,
    seg_codigo: 45,
    rep_codigo: 14,
    usu_codigo: 5,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-20T21:40:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Sebastian Nunez Huamanyalli"
  },
  {
    _id: 46,
    seg_codigo: 46,
    rep_codigo: 14,
    usu_codigo: 10,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-20T22:00:00.000Z"),
    seg_observacion: "Atencion inmediata y acompanamiento a la estudiante.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 47,
    seg_codigo: 47,
    rep_codigo: 14,
    usu_codigo: 10,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-21T17:40:00.000Z"),
    seg_observacion: "Se implemento ronda peatonal nocturna; caso cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 48,
    seg_codigo: 48,
    rep_codigo: 15,
    usu_codigo: 4,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-05T20:25:00.000Z"),
    seg_observacion: "Reporte ingresado por segundo arrebato en la zona.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Joseph Smith Ponce Galarza"
  },
  {
    _id: 49,
    seg_codigo: 49,
    rep_codigo: 15,
    usu_codigo: 10,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-05T21:00:00.000Z"),
    seg_observacion: "Revision de evidencia y parte de serenazgo.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 50,
    seg_codigo: 50,
    rep_codigo: 15,
    usu_codigo: 10,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-11-06T10:00:00.000Z"),
    seg_observacion: "Coordinacion con PNP San Miguel para operativo.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 51,
    seg_codigo: 51,
    rep_codigo: 15,
    usu_codigo: 10,
    est_codigo: 4,
    seg_fecha_hora: ISODate("2026-11-07T18:00:00.000Z"),
    seg_observacion: "Operativo preventivo ejecutado; en evaluacion de cierre.",
    estado_nombre: "Atendido",
    est_orden: 4,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 52,
    seg_codigo: 52,
    rep_codigo: 16,
    usu_codigo: 5,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-24T05:30:00.000Z"),
    seg_observacion: "Reporte ingresado en horario de madrugada.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Sebastian Nunez Huamanyalli"
  },
  {
    _id: 53,
    seg_codigo: 53,
    rep_codigo: 16,
    usu_codigo: 10,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-24T08:00:00.000Z"),
    seg_observacion: "Alerta compartida con serenazgo del sector.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 54,
    seg_codigo: 54,
    rep_codigo: 16,
    usu_codigo: 10,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-11-25T09:30:00.000Z"),
    seg_observacion: "Monitoreo continuo en horario de 05:00 a 07:00.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Denzel Patrick Pardo Tisnado"
  },
  {
    _id: 55,
    seg_codigo: 55,
    rep_codigo: 17,
    usu_codigo: 6,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-11T21:00:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Marcelo Stefano Garcia Dioses"
  },
  {
    _id: 56,
    seg_codigo: 56,
    rep_codigo: 17,
    usu_codigo: 11,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-12T08:00:00.000Z"),
    seg_observacion: "Confirmada oscuridad en tramo Alameda San Marcos.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 57,
    seg_codigo: 57,
    rep_codigo: 17,
    usu_codigo: 11,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-12T13:00:00.000Z"),
    seg_observacion: "Gestion con Luz del Sur y Serenazgo de Chorrillos.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 58,
    seg_codigo: 58,
    rep_codigo: 17,
    usu_codigo: 11,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-15T09:00:00.000Z"),
    seg_observacion: "Reflector temporal instalado por campus; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 59,
    seg_codigo: 59,
    rep_codigo: 18,
    usu_codigo: 6,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-28T21:35:00.000Z"),
    seg_observacion: "Reporte ingresado por asalto al paso.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Marcelo Stefano Garcia Dioses"
  },
  {
    _id: 60,
    seg_codigo: 60,
    rep_codigo: 18,
    usu_codigo: 11,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-29T07:30:00.000Z"),
    seg_observacion: "Contacto con estudiante y revision de perimetro.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 61,
    seg_codigo: 61,
    rep_codigo: 18,
    usu_codigo: 11,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-29T12:00:00.000Z"),
    seg_observacion: "Coordinacion con comisaria de Villa.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 62,
    seg_codigo: 62,
    rep_codigo: 18,
    usu_codigo: 11,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-30T18:35:00.000Z"),
    seg_observacion: "Patrullaje conjunto establecido en salidas nocturnas.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 63,
    seg_codigo: 63,
    rep_codigo: 19,
    usu_codigo: 6,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-12T07:45:00.000Z"),
    seg_observacion: "Reporte ingresado por semaforo inoperativo.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Marcelo Stefano Garcia Dioses"
  },
  {
    _id: 64,
    seg_codigo: 64,
    rep_codigo: 19,
    usu_codigo: 11,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-12T10:30:00.000Z"),
    seg_observacion: "Verificado en campo; riesgo alto para peatones.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 65,
    seg_codigo: 65,
    rep_codigo: 19,
    usu_codigo: 11,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-11-13T09:00:00.000Z"),
    seg_observacion: "Oficio enviado a municipalidad de Chorrillos.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Cesar Jeremy Alfaro Anaya"
  },
  {
    _id: 66,
    seg_codigo: 66,
    rep_codigo: 20,
    usu_codigo: 6,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-28T20:15:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante; pendiente de revision.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Marcelo Stefano Garcia Dioses"
  },
  {
    _id: 67,
    seg_codigo: 67,
    rep_codigo: 21,
    usu_codigo: 7,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-10-14T09:30:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante UNFV.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Jaime Flores Quispe"
  },
  {
    _id: 68,
    seg_codigo: 68,
    rep_codigo: 21,
    usu_codigo: 12,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-10-14T14:00:00.000Z"),
    seg_observacion: "Inspeccion de vereda y registro fotografico.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Luis Alberto Rojas Mendoza"
  },
  {
    _id: 69,
    seg_codigo: 69,
    rep_codigo: 21,
    usu_codigo: 12,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-10-15T10:00:00.000Z"),
    seg_observacion: "Solicitud de retiro de desmonte a Municipalidad de Brena.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Luis Alberto Rojas Mendoza"
  },
  {
    _id: 70,
    seg_codigo: 70,
    rep_codigo: 21,
    usu_codigo: 12,
    est_codigo: 5,
    seg_fecha_hora: ISODate("2026-10-18T09:30:00.000Z"),
    seg_observacion: "Desmonte retirado y paso habilitado; cerrado.",
    estado_nombre: "Cerrado",
    est_orden: 5,
    responsable_nombre: "Luis Alberto Rojas Mendoza"
  },
  {
    _id: 71,
    seg_codigo: 71,
    rep_codigo: 22,
    usu_codigo: 7,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-01T17:40:00.000Z"),
    seg_observacion: "Reporte ingresado por robo de bicicleta.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Jaime Flores Quispe"
  },
  {
    _id: 72,
    seg_codigo: 72,
    rep_codigo: 22,
    usu_codigo: 12,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-02T08:30:00.000Z"),
    seg_observacion: "Revision de camaras de acceso principal.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Luis Alberto Rojas Mendoza"
  },
  {
    _id: 73,
    seg_codigo: 73,
    rep_codigo: 22,
    usu_codigo: 12,
    est_codigo: 3,
    seg_fecha_hora: ISODate("2026-11-03T11:00:00.000Z"),
    seg_observacion: "Denuncia derivada a PNP del sector.",
    estado_nombre: "En atencion",
    est_orden: 3,
    responsable_nombre: "Luis Alberto Rojas Mendoza"
  },
  {
    _id: 74,
    seg_codigo: 74,
    rep_codigo: 23,
    usu_codigo: 7,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-29T21:00:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante; pendiente de revision.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Jaime Flores Quispe"
  },
  {
    _id: 75,
    seg_codigo: 75,
    rep_codigo: 24,
    usu_codigo: 8,
    est_codigo: 1,
    seg_fecha_hora: ISODate("2026-11-15T22:10:00.000Z"),
    seg_observacion: "Reporte ingresado por estudiante TECSUP.",
    estado_nombre: "Registrado",
    est_orden: 1,
    responsable_nombre: "Tristan Garcia Paredes"
  },
  {
    _id: 76,
    seg_codigo: 76,
    rep_codigo: 24,
    usu_codigo: 14,
    est_codigo: 2,
    seg_fecha_hora: ISODate("2026-11-16T09:00:00.000Z"),
    seg_observacion: "Evaluacion inicial de iluminacion en Av. Cascanueces.",
    estado_nombre: "En revision",
    est_orden: 2,
    responsable_nombre: "Rosa Elena Caceres Navarro"
  }
]);

// 18. acciones_realizadas (18 documentos - Tabla ERD: ACCION_REALIZADA)
db.acciones_realizadas.insertMany([
  {
    _id: 1,
    acc_codigo: 1,
    rep_codigo: 1,
    usu_codigo: 13,
    tac_codigo: 5,
    ent_codigo: 5,
    acc_descripcion: "Generacion de ticket de emergencia LS-2026-8841 por postes apagados.",
    acc_fecha_hora: ISODate("2026-10-06T11:15:00.000Z"),
    acc_resultado: "Atendido temporalmente en 28 horas",
    tipo_accion_nombre: "Reporte a empresa electrica",
    responsable_nombre: "Javier Dioses Salazar",
    entidad_externa_resumen: {
      ent_codigo: 5,
      ent_nombre: "Luz del Sur",
      ent_tipo: "Empresa de Servicios"
    }
  },
  {
    _id: 2,
    acc_codigo: 2,
    rep_codigo: 2,
    usu_codigo: 9,
    tac_codigo: 2,
    ent_codigo: null,
    acc_descripcion: "Extraccion de clips CCTV del paradero Primavera entre 20:30 y 20:50.",
    acc_fecha_hora: ISODate("2026-10-07T21:45:00.000Z"),
    acc_resultado: "Video preservado como evidencia",
    tipo_accion_nombre: "Revision de camaras",
    responsable_nombre: "Andy Anaya Avila",
    entidad_externa_resumen: null
  },
  {
    _id: 3,
    acc_codigo: 3,
    rep_codigo: 2,
    usu_codigo: 13,
    tac_codigo: 4,
    ent_codigo: 1,
    acc_descripcion: "Coordinacion con Serenazgo de Surco para unidad movil fija en salida nocturna.",
    acc_fecha_hora: ISODate("2026-10-08T09:30:00.000Z"),
    acc_resultado: "Patrullero asignado de 19:00 a 22:30",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Javier Dioses Salazar",
    entidad_externa_resumen: {
      ent_codigo: 1,
      ent_nombre: "Serenazgo de Santiago de Surco",
      ent_tipo: "Municipalidad / Serenazgo"
    }
  },
  {
    _id: 4,
    acc_codigo: 4,
    rep_codigo: 3,
    usu_codigo: 9,
    tac_codigo: 1,
    ent_codigo: null,
    acc_descripcion: "Inspeccion presencial de flujo vehicular en cruce Primavera con Encalada.",
    acc_fecha_hora: ISODate("2026-10-10T09:15:00.000Z"),
    acc_resultado: "Se documento falta de respeto al cruce",
    tipo_accion_nombre: "Verificacion en campo",
    responsable_nombre: "Andy Anaya Avila",
    entidad_externa_resumen: null
  },
  {
    _id: 5,
    acc_codigo: 5,
    rep_codigo: 4,
    usu_codigo: 13,
    tac_codigo: 4,
    ent_codigo: 4,
    acc_descripcion: "Envio de informe de reincidencia a comisaria de Monterrico (PNP).",
    acc_fecha_hora: ISODate("2026-10-13T10:45:00.000Z"),
    acc_resultado: "Rondas policiales incrementadas",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Javier Dioses Salazar",
    entidad_externa_resumen: {
      ent_codigo: 4,
      ent_nombre: "Policia Nacional del Peru - PNP",
      ent_tipo: "Fuerza Policial"
    }
  },
  {
    _id: 6,
    acc_codigo: 6,
    rep_codigo: 4,
    usu_codigo: 9,
    tac_codigo: 3,
    ent_codigo: null,
    acc_descripcion: "Despliegue de agente interno para acompanamiento grupal en salida 22:00.",
    acc_fecha_hora: ISODate("2026-10-13T21:45:00.000Z"),
    acc_resultado: "Sin incidentes en los siguientes 7 dias",
    tipo_accion_nombre: "Refuerzo de patrullaje",
    responsable_nombre: "Andy Anaya Avila",
    entidad_externa_resumen: null
  },
  {
    _id: 7,
    acc_codigo: 7,
    rep_codigo: 5,
    usu_codigo: 13,
    tac_codigo: 5,
    ent_codigo: 5,
    acc_descripcion: "Reiteracion formal de reclamo tecnico por reincidencia en Alonso de Molina.",
    acc_fecha_hora: ISODate("2026-10-19T14:30:00.000Z"),
    acc_resultado: "Cuadrilla reemplazo luminarias LED",
    tipo_accion_nombre: "Reporte a empresa electrica",
    responsable_nombre: "Javier Dioses Salazar",
    entidad_externa_resumen: {
      ent_codigo: 5,
      ent_nombre: "Luz del Sur",
      ent_tipo: "Empresa de Servicios"
    }
  },
  {
    _id: 8,
    acc_codigo: 8,
    rep_codigo: 6,
    usu_codigo: 9,
    tac_codigo: 3,
    ent_codigo: null,
    acc_descripcion: "Ronda disuasiva inmediata alrededor del puente peatonal Primavera.",
    acc_fecha_hora: ISODate("2026-10-22T21:35:00.000Z"),
    acc_resultado: "Sujetos se retiraron de la zona",
    tipo_accion_nombre: "Refuerzo de patrullaje",
    responsable_nombre: "Andy Anaya Avila",
    entidad_externa_resumen: null
  },
  {
    _id: 9,
    acc_codigo: 9,
    rep_codigo: 7,
    usu_codigo: 9,
    tac_codigo: 6,
    ent_codigo: null,
    acc_descripcion: "Colocacion de conos reflectivos y cinta de peligro alrededor del buzon.",
    acc_fecha_hora: ISODate("2026-10-25T11:20:00.000Z"),
    acc_resultado: "Riesgo de caida mitigado temporalmente",
    tipo_accion_nombre: "Senalizacion preventiva",
    responsable_nombre: "Andy Anaya Avila",
    entidad_externa_resumen: null
  },
  {
    _id: 10,
    acc_codigo: 10,
    rep_codigo: 8,
    usu_codigo: 13,
    tac_codigo: 2,
    ent_codigo: 4,
    acc_descripcion: "Entrega de grabacion CCTV a policia para identificacion de sospechoso.",
    acc_fecha_hora: ISODate("2026-11-03T11:00:00.000Z"),
    acc_resultado: "Incorporado a carpeta policial",
    tipo_accion_nombre: "Revision de camaras",
    responsable_nombre: "Javier Dioses Salazar",
    entidad_externa_resumen: {
      ent_codigo: 4,
      ent_nombre: "Policia Nacional del Peru - PNP",
      ent_tipo: "Fuerza Policial"
    }
  },
  {
    _id: 11,
    acc_codigo: 11,
    rep_codigo: 9,
    usu_codigo: 13,
    tac_codigo: 5,
    ent_codigo: 5,
    acc_descripcion: "Escalado de ticket LS-2026-9912 por falla recurrente de poste.",
    acc_fecha_hora: ISODate("2026-11-12T10:30:00.000Z"),
    acc_resultado: "Pendiente ejecucion definitiva",
    tipo_accion_nombre: "Reporte a empresa electrica",
    responsable_nombre: "Javier Dioses Salazar",
    entidad_externa_resumen: {
      ent_codigo: 5,
      ent_nombre: "Luz del Sur",
      ent_tipo: "Empresa de Servicios"
    }
  },
  {
    _id: 12,
    acc_codigo: 12,
    rep_codigo: 11,
    usu_codigo: 10,
    tac_codigo: 4,
    ent_codigo: 2,
    acc_descripcion: "Solicitud de punto fijo de Serenazgo San Miguel en Av. La Marina cuadra 28.",
    acc_fecha_hora: ISODate("2026-10-07T09:00:00.000Z"),
    acc_resultado: "Aceptado para horario de 18:30 a 22:00",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Denzel Patrick Pardo Tisnado",
    entidad_externa_resumen: {
      ent_codigo: 2,
      ent_nombre: "Serenazgo de San Miguel",
      ent_tipo: "Municipalidad / Serenazgo"
    }
  },
  {
    _id: 13,
    acc_codigo: 13,
    rep_codigo: 12,
    usu_codigo: 10,
    tac_codigo: 5,
    ent_codigo: 5,
    acc_descripcion: "Reporte de luminaria apagada en Calle Rafael Escardo cuadra 4.",
    acc_fecha_hora: ISODate("2026-10-11T11:20:00.000Z"),
    acc_resultado: "Luminaria reparada el 13/10",
    tipo_accion_nombre: "Reporte a empresa electrica",
    responsable_nombre: "Denzel Patrick Pardo Tisnado",
    entidad_externa_resumen: {
      ent_codigo: 5,
      ent_nombre: "Luz del Sur",
      ent_tipo: "Empresa de Servicios"
    }
  },
  {
    _id: 14,
    acc_codigo: 14,
    rep_codigo: 14,
    usu_codigo: 10,
    tac_codigo: 3,
    ent_codigo: null,
    acc_descripcion: "Implementacion de patrullaje a pie por Calle Rafael Escardo turno noche.",
    acc_fecha_hora: ISODate("2026-10-21T19:00:00.000Z"),
    acc_resultado: "Estudiantes reportan mayor seguridad",
    tipo_accion_nombre: "Refuerzo de patrullaje",
    responsable_nombre: "Denzel Patrick Pardo Tisnado",
    entidad_externa_resumen: null
  },
  {
    _id: 15,
    acc_codigo: 15,
    rep_codigo: 15,
    usu_codigo: 10,
    tac_codigo: 4,
    ent_codigo: 4,
    acc_descripcion: "Operativo preventivo conjunto con PNP San Miguel en paraderos de La Marina.",
    acc_fecha_hora: ISODate("2026-11-06T19:30:00.000Z"),
    acc_resultado: "Control de identidad ejecutado",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Denzel Patrick Pardo Tisnado",
    entidad_externa_resumen: {
      ent_codigo: 4,
      ent_nombre: "Policia Nacional del Peru - PNP",
      ent_tipo: "Fuerza Policial"
    }
  },
  {
    _id: 16,
    acc_codigo: 16,
    rep_codigo: 17,
    usu_codigo: 11,
    tac_codigo: 4,
    ent_codigo: 3,
    acc_descripcion: "Coordinacion con Serenazgo de Chorrillos y colocacion de reflector campus.",
    acc_fecha_hora: ISODate("2026-10-13T15:00:00.000Z"),
    acc_resultado: "Iluminacion perimetral reforzada",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Cesar Jeremy Alfaro Anaya",
    entidad_externa_resumen: {
      ent_codigo: 3,
      ent_nombre: "Serenazgo de Chorrillos",
      ent_tipo: "Municipalidad / Serenazgo"
    }
  },
  {
    _id: 17,
    acc_codigo: 17,
    rep_codigo: 18,
    usu_codigo: 11,
    tac_codigo: 4,
    ent_codigo: 4,
    acc_descripcion: "Mesa de coordinacion con Comisaria de Villa por asaltos nocturnos.",
    acc_fecha_hora: ISODate("2026-10-29T15:30:00.000Z"),
    acc_resultado: "Patrullaje conjunto acordado",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Cesar Jeremy Alfaro Anaya",
    entidad_externa_resumen: {
      ent_codigo: 4,
      ent_nombre: "Policia Nacional del Peru - PNP",
      ent_tipo: "Fuerza Policial"
    }
  },
  {
    _id: 18,
    acc_codigo: 18,
    rep_codigo: 21,
    usu_codigo: 12,
    tac_codigo: 4,
    ent_codigo: 6,
    acc_descripcion: "Oficio dirigido a Municipalidad de Brena solicitando limpieza de desmonte.",
    acc_fecha_hora: ISODate("2026-10-15T10:30:00.000Z"),
    acc_resultado: "Cuadrilla municipal libero la vereda",
    tipo_accion_nombre: "Coordinacion municipal",
    responsable_nombre: "Luis Alberto Rojas Mendoza",
    entidad_externa_resumen: {
      ent_codigo: 6,
      ent_nombre: "Municipalidad de Brena",
      ent_tipo: "Municipalidad / Obras"
    }
  }
]);

// 19. evaluaciones_riesgo (16 documentos - Tabla ERD: EVALUACION_RIESGO)
db.evaluaciones_riesgo.insertMany([
  {
    _id: 1,
    eva_codigo: 1,
    ubi_codigo: 1,
    niv_codigo: 3,
    mia_codigo: 2,
    eva_fecha_hora: ISODate("2026-10-10T00:00:00.000Z"),
    eva_puntaje: 74.5,
    eva_observacion: "Incremento de hurtos en horario nocturno 20:00-22:00.",
    nivel_riesgo_resumen: {
      niv_codigo: 3,
      niv_nombre: "Alto",
      niv_prioridad: 3
    },
    modelo_ia_resumen: {
      mia_codigo: 2,
      mia_nombre: "Motor Reglas AlertaRuta",
      mia_version: "1.2"
    }
  },
  {
    _id: 2,
    eva_codigo: 2,
    ubi_codigo: 1,
    niv_codigo: 4,
    mia_codigo: 3,
    eva_fecha_hora: ISODate("2026-11-05T00:00:00.000Z"),
    eva_puntaje: 88.2,
    eva_observacion: "Alta reincidencia de robos y merodeo en paradero Primavera.",
    nivel_riesgo_resumen: {
      niv_codigo: 4,
      niv_nombre: "Critico",
      niv_prioridad: 4
    },
    modelo_ia_resumen: {
      mia_codigo: 3,
      mia_nombre: "AlertaRuta RiskPredict ML",
      mia_version: "2.0"
    }
  },
  {
    _id: 3,
    eva_codigo: 3,
    ubi_codigo: 1,
    niv_codigo: 4,
    mia_codigo: 4,
    eva_fecha_hora: ISODate("2026-11-27T00:00:00.000Z"),
    eva_puntaje: 91.4,
    eva_observacion: "Modelo GNN confirma punto critico prioritario en salida nocturna.",
    nivel_riesgo_resumen: {
      niv_codigo: 4,
      niv_nombre: "Critico",
      niv_prioridad: 4
    },
    modelo_ia_resumen: {
      mia_codigo: 4,
      mia_nombre: "AlertaRuta SpatioTemporal GNN",
      mia_version: "2.1"
    }
  },
  {
    _id: 4,
    eva_codigo: 4,
    ubi_codigo: 2,
    niv_codigo: 3,
    mia_codigo: 2,
    eva_fecha_hora: ISODate("2026-10-15T00:00:00.000Z"),
    eva_puntaje: 79.0,
    eva_observacion: "Combinacion de baja iluminacion e intento de robo.",
    nivel_riesgo_resumen: {
      niv_codigo: 3,
      niv_nombre: "Alto",
      niv_prioridad: 3
    },
    modelo_ia_resumen: {
      mia_codigo: 2,
      mia_nombre: "Motor Reglas AlertaRuta",
      mia_version: "1.2"
    }
  },
  {
    _id: 5,
    eva_codigo: 5,
    ubi_codigo: 2,
    niv_codigo: 4,
    mia_codigo: 3,
    eva_fecha_hora: ISODate("2026-11-12T00:00:00.000Z"),
    eva_puntaje: 89.6,
    eva_observacion: "Falla reiterada de alumbrado eleva probabilidad de incidentes.",
    nivel_riesgo_resumen: {
      niv_codigo: 4,
      niv_nombre: "Critico",
      niv_prioridad: 4
    },
    modelo_ia_resumen: {
      mia_codigo: 3,
      mia_nombre: "AlertaRuta RiskPredict ML",
      mia_version: "2.0"
    }
  },
  {
    _id: 6,
    eva_codigo: 6,
    ubi_codigo: 3,
    niv_codigo: 2,
    mia_codigo: 2,
    eva_fecha_hora: ISODate("2026-10-20T00:00:00.000Z"),
    eva_puntaje: 54.0,
    eva_observacion: "Riesgo vial moderado en horas punta de salida.",
    nivel_riesgo_resumen: {
      niv_codigo: 2,
      niv_nombre: "Medio",
      niv_prioridad: 2
    },
    modelo_ia_resumen: {
      mia_codigo: 2,
      mia_nombre: "Motor Reglas AlertaRuta",
      mia_version: "1.2"
    }
  },
  {
    _id: 7,
    eva_codigo: 7,
    ubi_codigo: 4,
    niv_codigo: 1,
    mia_codigo: 1,
    eva_fecha_hora: ISODate("2026-10-29T00:00:00.000Z"),
    eva_puntaje: 31.5,
    eva_observacion: "Incidente aislado de infraestructura mitigado.",
    nivel_riesgo_resumen: {
      niv_codigo: 1,
      niv_nombre: "Bajo",
      niv_prioridad: 1
    },
    modelo_ia_resumen: {
      mia_codigo: 1,
      mia_nombre: "Evaluacion Manual Seguridad",
      mia_version: "1.0"
    }
  },
  {
    _id: 8,
    eva_codigo: 8,
    ubi_codigo: 5,
    niv_codigo: 3,
    mia_codigo: 3,
    eva_fecha_hora: ISODate("2026-10-18T00:00:00.000Z"),
    eva_puntaje: 76.8,
    eva_observacion: "Hurtos frecuentes y riesgo peatonal en Av. La Marina.",
    nivel_riesgo_resumen: {
      niv_codigo: 3,
      niv_nombre: "Alto",
      niv_prioridad: 3
    },
    modelo_ia_resumen: {
      mia_codigo: 3,
      mia_nombre: "AlertaRuta RiskPredict ML",
      mia_version: "2.0"
    }
  },
  {
    _id: 9,
    eva_codigo: 9,
    ubi_codigo: 5,
    niv_codigo: 4,
    mia_codigo: 4,
    eva_fecha_hora: ISODate("2026-11-08T00:00:00.000Z"),
    eva_puntaje: 86.1,
    eva_observacion: "Reincidencia de arrebatos en paradero corredor rojo.",
    nivel_riesgo_resumen: {
      niv_codigo: 4,
      niv_nombre: "Critico",
      niv_prioridad: 4
    },
    modelo_ia_resumen: {
      mia_codigo: 4,
      mia_nombre: "AlertaRuta SpatioTemporal GNN",
      mia_version: "2.1"
    }
  },
  {
    _id: 10,
    eva_codigo: 10,
    ubi_codigo: 6,
    niv_codigo: 3,
    mia_codigo: 3,
    eva_fecha_hora: ISODate("2026-10-25T00:00:00.000Z"),
    eva_puntaje: 71.2,
    eva_observacion: "Iluminacion deficiente asociada a incidente de acoso.",
    nivel_riesgo_resumen: {
      niv_codigo: 3,
      niv_nombre: "Alto",
      niv_prioridad: 3
    },
    modelo_ia_resumen: {
      mia_codigo: 3,
      mia_nombre: "AlertaRuta RiskPredict ML",
      mia_version: "2.0"
    }
  },
  {
    _id: 11,
    eva_codigo: 11,
    ubi_codigo: 7,
    niv_codigo: 2,
    mia_codigo: 2,
    eva_fecha_hora: ISODate("2026-11-25T00:00:00.000Z"),
    eva_puntaje: 58.4,
    eva_observacion: "Actividad sospechosa en franja de madrugada.",
    nivel_riesgo_resumen: {
      niv_codigo: 2,
      niv_nombre: "Medio",
      niv_prioridad: 2
    },
    modelo_ia_resumen: {
      mia_codigo: 2,
      mia_nombre: "Motor Reglas AlertaRuta",
      mia_version: "1.2"
    }
  },
  {
    _id: 12,
    eva_codigo: 12,
    ubi_codigo: 8,
    niv_codigo: 3,
    mia_codigo: 3,
    eva_fecha_hora: ISODate("2026-10-30T00:00:00.000Z"),
    eva_puntaje: 81.0,
    eva_observacion: "Tramo descampado oscuro con asalto reportado.",
    nivel_riesgo_resumen: {
      niv_codigo: 3,
      niv_nombre: "Alto",
      niv_prioridad: 3
    },
    modelo_ia_resumen: {
      mia_codigo: 3,
      mia_nombre: "AlertaRuta RiskPredict ML",
      mia_version: "2.0"
    }
  },
  {
    _id: 13,
    eva_codigo: 13,
    ubi_codigo: 8,
    niv_codigo: 4,
    mia_codigo: 4,
    eva_fecha_hora: ISODate("2026-11-29T00:00:00.000Z"),
    eva_puntaje: 87.5,
    eva_observacion: "Nueva alerta por oscuridad eleva riesgo a nivel Critico.",
    nivel_riesgo_resumen: {
      niv_codigo: 4,
      niv_nombre: "Critico",
      niv_prioridad: 4
    },
    modelo_ia_resumen: {
      mia_codigo: 4,
      mia_nombre: "AlertaRuta SpatioTemporal GNN",
      mia_version: "2.1"
    }
  },
  {
    _id: 14,
    eva_codigo: 14,
    ubi_codigo: 9,
    niv_codigo: 2,
    mia_codigo: 2,
    eva_fecha_hora: ISODate("2026-11-15T00:00:00.000Z"),
    eva_puntaje: 62.0,
    eva_observacion: "Semaforo inoperativo representa riesgo vial medio-alto.",
    nivel_riesgo_resumen: {
      niv_codigo: 2,
      niv_nombre: "Medio",
      niv_prioridad: 2
    },
    modelo_ia_resumen: {
      mia_codigo: 2,
      mia_nombre: "Motor Reglas AlertaRuta",
      mia_version: "1.2"
    }
  },
  {
    _id: 15,
    eva_codigo: 15,
    ubi_codigo: 10,
    niv_codigo: 3,
    mia_codigo: 3,
    eva_fecha_hora: ISODate("2026-11-30T00:00:00.000Z"),
    eva_puntaje: 73.4,
    eva_observacion: "Robo de bicicleta y merodeo nocturno cerca de UNFV.",
    nivel_riesgo_resumen: {
      niv_codigo: 3,
      niv_nombre: "Alto",
      niv_prioridad: 3
    },
    modelo_ia_resumen: {
      mia_codigo: 3,
      mia_nombre: "AlertaRuta RiskPredict ML",
      mia_version: "2.0"
    }
  },
  {
    _id: 16,
    eva_codigo: 16,
    ubi_codigo: 12,
    niv_codigo: 2,
    mia_codigo: 1,
    eva_fecha_hora: ISODate("2026-11-18T00:00:00.000Z"),
    eva_puntaje: 52.0,
    eva_observacion: "Acceso norte requiere evaluacion de alumbrado publico.",
    nivel_riesgo_resumen: {
      niv_codigo: 2,
      niv_nombre: "Medio",
      niv_prioridad: 2
    },
    modelo_ia_resumen: {
      mia_codigo: 1,
      mia_nombre: "Evaluacion Manual Seguridad",
      mia_version: "1.0"
    }
  }
]);

// 20. notificaciones (15 documentos - Tabla ERD: NOTIFICACION)
db.notificaciones.insertMany([
  {
    _id: 1,
    not_codigo: 1,
    usu_codigo: 1,
    rep_codigo: 1,
    tno_codigo: 1,
    not_titulo: "Reporte #1 registrado",
    not_mensaje: "Tu reporte sobre falta de iluminacion fue recibido.",
    not_fecha_hora: ISODate("2026-10-05T21:16:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Confirmacion de registro"
  },
  {
    _id: 2,
    not_codigo: 2,
    usu_codigo: 1,
    rep_codigo: 1,
    tno_codigo: 4,
    not_titulo: "Reporte #1 cerrado",
    not_mensaje: "El alumbrado en Jr. Alonso de Molina fue restablecido.",
    not_fecha_hora: ISODate("2026-10-07T15:20:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Cierre de reporte"
  },
  {
    _id: 3,
    not_codigo: 3,
    usu_codigo: 2,
    rep_codigo: 2,
    tno_codigo: 2,
    not_titulo: "Reporte #2 en atencion",
    not_mensaje: "Se coordino patrullaje con Serenazgo de Surco.",
    not_fecha_hora: ISODate("2026-10-08T09:05:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Cambio de estado"
  },
  {
    _id: 4,
    not_codigo: 4,
    usu_codigo: 2,
    rep_codigo: 2,
    tno_codigo: 4,
    not_titulo: "Reporte #2 cerrado",
    not_mensaje: "Se asigno unidad movil fija en paradero Primavera.",
    not_fecha_hora: ISODate("2026-10-09T08:45:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Cierre de reporte"
  },
  {
    _id: 5,
    not_codigo: 5,
    usu_codigo: 1,
    rep_codigo: 4,
    tno_codigo: 3,
    not_titulo: "Accion en reporte #4",
    not_mensaje: "Se habilito escolta peatonal a las 22:00 en Alonso de Molina.",
    not_fecha_hora: ISODate("2026-10-13T21:50:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Nueva accion registrada"
  },
  {
    _id: 6,
    not_codigo: 6,
    usu_codigo: 3,
    rep_codigo: 9,
    tno_codigo: 2,
    not_titulo: "Reporte #9 en atencion",
    not_mensaje: "Tu reporte de luminaria fue escalado a Luz del Sur.",
    not_fecha_hora: ISODate("2026-11-12T10:05:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Cambio de estado"
  },
  {
    _id: 7,
    not_codigo: 7,
    usu_codigo: 1,
    rep_codigo: 10,
    tno_codigo: 2,
    not_titulo: "Reporte #10 en revision",
    not_mensaje: "Seguridad esta revisando las camaras del puente peatonal.",
    not_fecha_hora: ISODate("2026-11-27T09:05:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Cambio de estado"
  },
  {
    _id: 8,
    not_codigo: 8,
    usu_codigo: 4,
    rep_codigo: 11,
    tno_codigo: 4,
    not_titulo: "Reporte #11 cerrado",
    not_mensaje: "Serenazgo San Miguel asigno patrullaje en Av. La Marina.",
    not_fecha_hora: ISODate("2026-10-08T01:25:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Cierre de reporte"
  },
  {
    _id: 9,
    not_codigo: 9,
    usu_codigo: 5,
    rep_codigo: 14,
    tno_codigo: 4,
    not_titulo: "Reporte #14 cerrado",
    not_mensaje: "Se implemento ronda peatonal nocturna en Calle Rafael Escardo.",
    not_fecha_hora: ISODate("2026-10-21T17:45:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Cierre de reporte"
  },
  {
    _id: 10,
    not_codigo: 10,
    usu_codigo: 4,
    rep_codigo: 15,
    tno_codigo: 3,
    not_titulo: "Accion en reporte #15",
    not_mensaje: "Se ejecuto operativo preventivo conjunto con PNP San Miguel.",
    not_fecha_hora: ISODate("2026-11-06T20:00:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Nueva accion registrada"
  },
  {
    _id: 11,
    not_codigo: 11,
    usu_codigo: 5,
    rep_codigo: 16,
    tno_codigo: 2,
    not_titulo: "Reporte #16 en atencion",
    not_mensaje: "Se activo monitoreo preventivo de madrugada en Av. Brasil.",
    not_fecha_hora: ISODate("2026-11-25T09:35:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Cambio de estado"
  },
  {
    _id: 12,
    not_codigo: 12,
    usu_codigo: 6,
    rep_codigo: 18,
    tno_codigo: 4,
    not_titulo: "Reporte #18 cerrado",
    not_mensaje: "Se acordo patrullaje conjunto con comisaria de Villa.",
    not_fecha_hora: ISODate("2026-10-30T18:40:00.000Z"),
    not_leida: true,
    tipo_notificacion_nombre: "Cierre de reporte"
  },
  {
    _id: 13,
    not_codigo: 13,
    usu_codigo: 6,
    rep_codigo: 19,
    tno_codigo: 2,
    not_titulo: "Reporte #19 en atencion",
    not_mensaje: "Se envio oficio a Municipalidad de Chorrillos por semaforo.",
    not_fecha_hora: ISODate("2026-11-13T09:10:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Cambio de estado"
  },
  {
    _id: 14,
    not_codigo: 14,
    usu_codigo: 7,
    rep_codigo: 22,
    tno_codigo: 2,
    not_titulo: "Reporte #22 en atencion",
    not_mensaje: "La denuncia por robo de bicicleta fue derivada a la PNP.",
    not_fecha_hora: ISODate("2026-11-03T11:10:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Cambio de estado"
  },
  {
    _id: 15,
    not_codigo: 15,
    usu_codigo: 1,
    rep_codigo: null,
    tno_codigo: 5,
    not_titulo: "Alerta preventiva Monterrico",
    not_mensaje: "Se detecto nivel de riesgo Critico en Paradero Primavera de 20:00-22:00.",
    not_fecha_hora: ISODate("2026-11-27T18:00:00.000Z"),
    not_leida: false,
    tipo_notificacion_nombre: "Alerta preventiva de zona"
  }
]);

print("=== Carga inicial completada: 260 documentos en 20 colecciones ===");
