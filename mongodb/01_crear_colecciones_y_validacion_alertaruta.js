/* ============================================================================
   PROYECTO:    AlertaRuta (Startup: RutaSegura Tech)
   CURSO:       1ASI0400 / 1ASI0787 - Base de Datos (UPC)
   ARCHIVO:     01_crear_colecciones_y_validacion_alertaruta.js
   DESCRIPCION: Script MongoDB (mongosh) que crea la base de datos AlertaRuta
                con las 20 COLECCIONES correspondientes 1:1 a las 20 tablas
                del diagrama fisico AlertaRuta_1.vuerd (111 atributos exactos),
                aplicando:
                  - Seccion 3.4.1: 20 colecciones (11 catalogos + 9 operativas)
                  - Seccion 3.4.2: JSON Schema Validation ($jsonSchema) estricto
                    en TODAS las colecciones (tipos BSON, required, enum,
                    rangos numericos, regex y validacion GeoJSON)
                  - Seccion 3.4.3: Patrones de modelado NoSQL aplicados:
                      * Embedded Document Pattern (GeoJSON en ubicaciones)
                      * Extended Reference Pattern (resumenes desnormalizados
                        en instituciones, usuarios, ubicaciones, reportes,
                        evidencias, seguimientos, acciones, evaluaciones,
                        notificaciones)
                      * Subset Pattern (ultimas_evaluaciones[] en ubicaciones,
                        ultimos_seguimientos[] y evidencias_resumen[] en reportes)
                      * Computed Pattern (estado_actual, franja_horaria,
                        total_evidencias, total_acciones, horas_atencion)
                  - Indices de rendimiento, unicos y geoespacial (2dsphere)
   MOTOR:       MongoDB 6.0 / 7.0 / 8.0 (mongosh)
   ============================================================================ */

db = db.getSiblingDB("AlertaRuta");

// Limpieza controlada para re-ejecucion limpia en entorno de desarrollo
const colecciones = [
  "notificaciones",
  "evaluaciones_riesgo",
  "acciones_realizadas",
  "seguimientos",
  "evidencias",
  "reportes",
  "ubicaciones",
  "usuarios",
  "instituciones",
  "tipos_notificacion",
  "modelos_ia",
  "niveles_riesgo",
  "entidades_externas",
  "tipos_accion",
  "estados_reporte",
  "tipos_evidencia",
  "tipos_riesgo",
  "roles",
  "tipos_institucion",
  "distritos"
];

colecciones.forEach(function (nombre) {
  if (db.getCollectionNames().includes(nombre)) {
    db.getCollection(nombre).drop();
  }
});

/* ============================================================================
   1. COLECCIONES CATALOGO / MAESTRAS (11 COLECCIONES)
   ============================================================================ */

// 1.1 distritos (Tabla ERD: DISTRITO)
db.createCollection("distritos", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion distritos",
      required: ["_id", "dis_codigo", "dis_nombre", "dis_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        dis_codigo: { bsonType: "int", minimum: 1 },
        dis_nombre: { bsonType: "string", minLength: 2, maxLength: 60 },
        dis_estado: { bsonType: "bool" }
      }
    }
  }
});
db.distritos.createIndex({ dis_codigo: 1 }, { unique: true, name: "ux_distritos_codigo" });
db.distritos.createIndex({ dis_nombre: 1 }, { unique: true, name: "ux_distritos_nombre" });

// 1.2 tipos_institucion (Tabla ERD: TIPO_INSTITUCION)
db.createCollection("tipos_institucion", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion tipos_institucion",
      required: ["_id", "tin_codigo", "tin_nombre", "tin_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        tin_codigo: { bsonType: "int", minimum: 1 },
        tin_nombre: { bsonType: "string", minLength: 2, maxLength: 50 },
        tin_estado: { bsonType: "bool" }
      }
    }
  }
});
db.tipos_institucion.createIndex({ tin_codigo: 1 }, { unique: true, name: "ux_tipos_inst_codigo" });
db.tipos_institucion.createIndex({ tin_nombre: 1 }, { unique: true, name: "ux_tipos_inst_nombre" });

// 1.3 roles (Tabla ERD: ROL)
db.createCollection("roles", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion roles",
      required: ["_id", "rol_codigo", "rol_nombre", "rol_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        rol_codigo: { bsonType: "int", minimum: 1 },
        rol_nombre: { bsonType: "string", minLength: 3, maxLength: 50 },
        rol_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        rol_estado: { bsonType: "bool" }
      }
    }
  }
});
db.roles.createIndex({ rol_codigo: 1 }, { unique: true, name: "ux_roles_codigo" });
db.roles.createIndex({ rol_nombre: 1 }, { unique: true, name: "ux_roles_nombre" });

// 1.4 tipos_riesgo (Tabla ERD: TIPO_RIESGO)
db.createCollection("tipos_riesgo", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion tipos_riesgo",
      required: ["_id", "tip_codigo", "tip_nombre", "tip_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        tip_codigo: { bsonType: "int", minimum: 1 },
        tip_nombre: { bsonType: "string", minLength: 3, maxLength: 80 },
        tip_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        tip_estado: { bsonType: "bool" }
      }
    }
  }
});
db.tipos_riesgo.createIndex({ tip_codigo: 1 }, { unique: true, name: "ux_tipos_riesgo_codigo" });
db.tipos_riesgo.createIndex({ tip_nombre: 1 }, { unique: true, name: "ux_tipos_riesgo_nombre" });

// 1.5 tipos_evidencia (Tabla ERD: TIPO_EVIDENCIA)
db.createCollection("tipos_evidencia", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion tipos_evidencia",
      required: ["_id", "tev_codigo", "tev_nombre", "tev_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        tev_codigo: { bsonType: "int", minimum: 1 },
        tev_nombre: { bsonType: "string", minLength: 2, maxLength: 50 },
        tev_estado: { bsonType: "bool" }
      }
    }
  }
});
db.tipos_evidencia.createIndex({ tev_codigo: 1 }, { unique: true, name: "ux_tipos_evidencia_codigo" });
db.tipos_evidencia.createIndex({ tev_nombre: 1 }, { unique: true, name: "ux_tipos_evidencia_nombre" });

// 1.6 estados_reporte (Tabla ERD: ESTADO_REPORTE)
db.createCollection("estados_reporte", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion estados_reporte",
      required: ["_id", "est_codigo", "est_nombre", "est_orden", "est_activo"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        est_codigo: { bsonType: "int", minimum: 1 },
        est_nombre: { bsonType: "string", minLength: 3, maxLength: 50 },
        est_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        est_orden: { bsonType: "int", minimum: 1 },
        est_activo: { bsonType: "bool" }
      }
    }
  }
});
db.estados_reporte.createIndex({ est_codigo: 1 }, { unique: true, name: "ux_estados_codigo" });
db.estados_reporte.createIndex({ est_nombre: 1 }, { unique: true, name: "ux_estados_nombre" });
db.estados_reporte.createIndex({ est_orden: 1 }, { unique: true, name: "ux_estados_orden" });

// 1.7 tipos_accion (Tabla ERD: TIPO_ACCION)
db.createCollection("tipos_accion", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion tipos_accion",
      required: ["_id", "tac_codigo", "tac_nombre", "tac_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        tac_codigo: { bsonType: "int", minimum: 1 },
        tac_nombre: { bsonType: "string", minLength: 3, maxLength: 80 },
        tac_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        tac_estado: { bsonType: "bool" }
      }
    }
  }
});
db.tipos_accion.createIndex({ tac_codigo: 1 }, { unique: true, name: "ux_tipos_accion_codigo" });
db.tipos_accion.createIndex({ tac_nombre: 1 }, { unique: true, name: "ux_tipos_accion_nombre" });

// 1.8 entidades_externas (Tabla ERD: ENTIDAD_EXTERNA)
db.createCollection("entidades_externas", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion entidades_externas",
      required: ["_id", "ent_codigo", "ent_nombre", "ent_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        ent_codigo: { bsonType: "int", minimum: 1 },
        ent_nombre: { bsonType: "string", minLength: 3, maxLength: 100 },
        ent_tipo: { bsonType: ["string", "null"], maxLength: 50 },
        ent_estado: { bsonType: "bool" }
      }
    }
  }
});
db.entidades_externas.createIndex({ ent_codigo: 1 }, { unique: true, name: "ux_entidades_codigo" });
db.entidades_externas.createIndex({ ent_nombre: 1 }, { unique: true, name: "ux_entidades_nombre" });

// 1.9 niveles_riesgo (Tabla ERD: NIVEL_RIESGO)
db.createCollection("niveles_riesgo", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion niveles_riesgo",
      required: ["_id", "niv_codigo", "niv_nombre", "niv_prioridad", "niv_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        niv_codigo: { bsonType: "int", minimum: 1 },
        niv_nombre: { enum: ["Bajo", "Medio", "Alto", "Critico"] },
        niv_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        niv_prioridad: { bsonType: "int", minimum: 1, maximum: 10 },
        niv_estado: { bsonType: "bool" }
      }
    }
  }
});
db.niveles_riesgo.createIndex({ niv_codigo: 1 }, { unique: true, name: "ux_niveles_codigo" });
db.niveles_riesgo.createIndex({ niv_prioridad: 1 }, { unique: true, name: "ux_niveles_prioridad" });

// 1.10 modelos_ia (Tabla ERD: MODELO_IA)
db.createCollection("modelos_ia", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion modelos_ia",
      required: ["_id", "mia_codigo", "mia_nombre", "mia_version", "mia_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        mia_codigo: { bsonType: "int", minimum: 1 },
        mia_nombre: { bsonType: "string", minLength: 3, maxLength: 100 },
        mia_version: { bsonType: "string", pattern: "^[0-9]+\\.[0-9]+(\\.[0-9]+)?$", maxLength: 20 },
        mia_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        mia_estado: { bsonType: "bool" }
      }
    }
  }
});
db.modelos_ia.createIndex({ mia_codigo: 1 }, { unique: true, name: "ux_modelos_ia_codigo" });
db.modelos_ia.createIndex({ mia_nombre: 1, mia_version: 1 }, { unique: true, name: "ux_modelos_ia_nombre_ver" });

// 1.11 tipos_notificacion (Tabla ERD: TIPO_NOTIFICACION)
db.createCollection("tipos_notificacion", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion tipos_notificacion",
      required: ["_id", "tno_codigo", "tno_nombre", "tno_estado"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        tno_codigo: { bsonType: "int", minimum: 1 },
        tno_nombre: { bsonType: "string", minLength: 3, maxLength: 50 },
        tno_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        tno_estado: { bsonType: "bool" }
      }
    }
  }
});
db.tipos_notificacion.createIndex({ tno_codigo: 1 }, { unique: true, name: "ux_tipos_notif_codigo" });
db.tipos_notificacion.createIndex({ tno_nombre: 1 }, { unique: true, name: "ux_tipos_notif_nombre" });

/* ============================================================================
   2. COLECCIONES PRINCIPALES / TRANSACCIONALES (9 COLECCIONES + PATRONES NoSQL)
   ============================================================================ */

// 2.1 instituciones (Tabla ERD: INSTITUCION + Extended Reference Pattern)
db.createCollection("instituciones", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion instituciones",
      required: [
        "_id", "inst_codigo", "tin_codigo", "dis_codigo",
        "inst_nombre", "inst_direccion", "inst_estado"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        inst_codigo: { bsonType: "int", minimum: 1 },
        tin_codigo: { bsonType: "int", minimum: 1 },
        dis_codigo: { bsonType: "int", minimum: 1 },
        inst_nombre: { bsonType: "string", minLength: 3, maxLength: 100 },
        inst_direccion: { bsonType: "string", minLength: 5, maxLength: 150 },
        inst_correo: {
          bsonType: ["string", "null"],
          pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$",
          maxLength: 100
        },
        inst_telefono: { bsonType: ["string", "null"], maxLength: 20 },
        inst_estado: { bsonType: "bool" },
        // Patron Extended Reference
        tipo_institucion_resumen: {
          bsonType: "object",
          required: ["tin_codigo", "tin_nombre"],
          properties: {
            tin_codigo: { bsonType: "int" },
            tin_nombre: { bsonType: "string" }
          }
        },
        distrito_resumen: {
          bsonType: "object",
          required: ["dis_codigo", "dis_nombre"],
          properties: {
            dis_codigo: { bsonType: "int" },
            dis_nombre: { bsonType: "string" }
          }
        }
      }
    }
  }
});
db.instituciones.createIndex({ inst_codigo: 1 }, { unique: true, name: "ux_instituciones_codigo" });
db.instituciones.createIndex({ inst_nombre: 1 }, { unique: true, name: "ux_instituciones_nombre" });
db.instituciones.createIndex({ dis_codigo: 1, tin_codigo: 1 }, { name: "ix_instituciones_dis_tin" });

// 2.2 usuarios (Tabla ERD: USUARIO + Extended Reference Pattern)
db.createCollection("usuarios", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion usuarios",
      required: [
        "_id", "usu_codigo", "inst_codigo", "rol_codigo",
        "usu_nombres", "usu_apellidos", "usu_correo",
        "usu_contrasena", "usu_fecha_registro", "usu_estado"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        usu_codigo: { bsonType: "int", minimum: 1 },
        inst_codigo: { bsonType: "int", minimum: 1 },
        rol_codigo: { bsonType: "int", minimum: 1 },
        usu_nombres: { bsonType: "string", minLength: 2, maxLength: 100 },
        usu_apellidos: { bsonType: "string", minLength: 2, maxLength: 100 },
        usu_correo: {
          bsonType: "string",
          pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$",
          maxLength: 120
        },
        usu_telefono: { bsonType: ["string", "null"], maxLength: 20 },
        usu_contrasena: { bsonType: "string", minLength: 8, maxLength: 255 },
        usu_fecha_registro: { bsonType: "date" },
        usu_estado: { enum: ["Activo", "Inactivo", "Bloqueado"] },
        // Patron Extended Reference
        institucion_resumen: {
          bsonType: "object",
          required: ["inst_codigo", "inst_nombre"],
          properties: {
            inst_codigo: { bsonType: "int" },
            inst_nombre: { bsonType: "string" }
          }
        },
        rol_resumen: {
          bsonType: "object",
          required: ["rol_codigo", "rol_nombre"],
          properties: {
            rol_codigo: { bsonType: "int" },
            rol_nombre: { bsonType: "string" }
          }
        }
      }
    }
  }
});
db.usuarios.createIndex({ usu_codigo: 1 }, { unique: true, name: "ux_usuarios_codigo" });
db.usuarios.createIndex({ usu_correo: 1 }, { unique: true, name: "ux_usuarios_correo" });
db.usuarios.createIndex({ inst_codigo: 1, rol_codigo: 1 }, { name: "ix_usuarios_inst_rol" });

// 2.3 ubicaciones (Tabla ERD: UBICACION + Embedded GeoJSON + Extended Reference + Subset Pattern)
db.createCollection("ubicaciones", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion ubicaciones",
      required: [
        "_id", "ubi_codigo", "inst_codigo", "dis_codigo",
        "ubi_direccion", "ubi_latitud", "ubi_longitud", "geo"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        ubi_codigo: { bsonType: "int", minimum: 1 },
        inst_codigo: { bsonType: "int", minimum: 1 },
        dis_codigo: { bsonType: "int", minimum: 1 },
        ubi_direccion: { bsonType: "string", minLength: 5, maxLength: 150 },
        ubi_latitud: { bsonType: ["double", "int", "decimal"], minimum: -90, maximum: 90 },
        ubi_longitud: { bsonType: ["double", "int", "decimal"], minimum: -180, maximum: 180 },
        ubi_referencia: { bsonType: ["string", "null"], maxLength: 200 },
        // Patron Embedded Document (GeoJSON para indice 2dsphere)
        geo: {
          bsonType: "object",
          required: ["type", "coordinates"],
          properties: {
            type: { enum: ["Point"] },
            coordinates: {
              bsonType: "array",
              minItems: 2,
              maxItems: 2,
              items: { bsonType: ["double", "int", "decimal"] }
            }
          }
        },
        // Patron Extended Reference
        institucion_resumen: {
          bsonType: "object",
          required: ["inst_codigo", "inst_nombre"],
          properties: {
            inst_codigo: { bsonType: "int" },
            inst_nombre: { bsonType: "string" }
          }
        },
        distrito_resumen: {
          bsonType: "object",
          required: ["dis_codigo", "dis_nombre"],
          properties: {
            dis_codigo: { bsonType: "int" },
            dis_nombre: { bsonType: "string" }
          }
        },
        // Patron Subset: ultimas 3 evaluaciones IA para consultas rapidas del mapa
        ultimas_evaluaciones: {
          bsonType: "array",
          maxItems: 3,
          items: {
            bsonType: "object",
            required: ["eva_codigo", "niv_nombre", "mia_nombre", "eva_fecha_hora", "eva_puntaje"],
            properties: {
              eva_codigo: { bsonType: "int" },
              niv_nombre: { enum: ["Bajo", "Medio", "Alto", "Critico"] },
              mia_nombre: { bsonType: "string" },
              eva_fecha_hora: { bsonType: "date" },
              eva_puntaje: { bsonType: ["double", "int", "decimal", "null"], minimum: 0, maximum: 100 }
            }
          }
        }
      }
    }
  }
});
db.ubicaciones.createIndex({ ubi_codigo: 1 }, { unique: true, name: "ux_ubicaciones_codigo" });
db.ubicaciones.createIndex({ geo: "2dsphere" }, { name: "ix_ubicaciones_geo_2dsphere" });
db.ubicaciones.createIndex({ inst_codigo: 1, dis_codigo: 1 }, { name: "ix_ubicaciones_inst_dis" });

// 2.4 reportes (Tabla ERD: REPORTE + Extended Reference + Subset + Computed Pattern)
db.createCollection("reportes", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion reportes",
      required: [
        "_id", "rep_codigo", "usu_codigo", "tip_codigo", "ubi_codigo",
        "rep_descripcion", "rep_fecha_hora", "rep_activo"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        rep_codigo: { bsonType: "int", minimum: 1 },
        usu_codigo: { bsonType: "int", minimum: 1 },
        tip_codigo: { bsonType: "int", minimum: 1 },
        ubi_codigo: { bsonType: "int", minimum: 1 },
        rep_descripcion: { bsonType: "string", minLength: 10, maxLength: 500 },
        rep_fecha_hora: { bsonType: "date" },
        rep_activo: { bsonType: "bool" },
        // Patron Extended Reference
        autor_resumen: {
          bsonType: "object",
          required: ["usu_codigo", "nombre_completo", "inst_nombre"],
          properties: {
            usu_codigo: { bsonType: "int" },
            nombre_completo: { bsonType: "string" },
            inst_nombre: { bsonType: "string" }
          }
        },
        tipo_riesgo_resumen: {
          bsonType: "object",
          required: ["tip_codigo", "tip_nombre"],
          properties: {
            tip_codigo: { bsonType: "int" },
            tip_nombre: { bsonType: "string" }
          }
        },
        ubicacion_resumen: {
          bsonType: "object",
          required: ["ubi_codigo", "ubi_direccion", "dis_nombre", "inst_codigo", "inst_nombre"],
          properties: {
            ubi_codigo: { bsonType: "int" },
            ubi_direccion: { bsonType: "string" },
            dis_nombre: { bsonType: "string" },
            inst_codigo: { bsonType: "int" },
            inst_nombre: { bsonType: "string" }
          }
        },
        // Patron Computed (evita recalculos pesados en bandeja operativa)
        estado_actual: { enum: ["Registrado", "En revision", "En atencion", "Atendido", "Cerrado"] },
        franja_horaria: {
          enum: [
            "Madrugada (00:00-05:59)",
            "Manana (06:00-11:59)",
            "Tarde (12:00-17:59)",
            "Noche (18:00-23:59)"
          ]
        },
        total_evidencias: { bsonType: "int", minimum: 0 },
        total_acciones: { bsonType: "int", minimum: 0 },
        horas_atencion: { bsonType: ["double", "int", "decimal", "null"], minimum: 0 },
        // Patron Subset / Embedded Document (vista previa de evidencias y ultimos 3 seguimientos)
        evidencias_resumen: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["evi_codigo", "tev_nombre", "evi_archivo"],
            properties: {
              evi_codigo: { bsonType: "int" },
              tev_nombre: { bsonType: "string" },
              evi_archivo: { bsonType: "string" }
            }
          }
        },
        ultimos_seguimientos: {
          bsonType: "array",
          maxItems: 3,
          items: {
            bsonType: "object",
            required: ["seg_codigo", "est_nombre", "seg_fecha_hora", "responsable"],
            properties: {
              seg_codigo: { bsonType: "int" },
              est_nombre: { bsonType: "string" },
              seg_fecha_hora: { bsonType: "date" },
              responsable: { bsonType: "string" },
              seg_observacion: { bsonType: ["string", "null"] }
            }
          }
        }
      }
    }
  }
});
db.reportes.createIndex({ rep_codigo: 1 }, { unique: true, name: "ux_reportes_codigo" });
db.reportes.createIndex({ ubi_codigo: 1, rep_fecha_hora: -1 }, { name: "ix_reportes_ubi_fecha" });
db.reportes.createIndex({ tip_codigo: 1, estado_actual: 1 }, { name: "ix_reportes_tip_estado" });
db.reportes.createIndex({ usu_codigo: 1, rep_fecha_hora: -1 }, { name: "ix_reportes_usu_fecha" });

// 2.5 evidencias (Tabla ERD: EVIDENCIA + Extended Reference)
db.createCollection("evidencias", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion evidencias",
      required: [
        "_id", "evi_codigo", "rep_codigo", "tev_codigo",
        "evi_archivo", "evi_fecha_hora"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        evi_codigo: { bsonType: "int", minimum: 1 },
        rep_codigo: { bsonType: "int", minimum: 1 },
        tev_codigo: { bsonType: "int", minimum: 1 },
        evi_archivo: { bsonType: "string", minLength: 3, maxLength: 255 },
        evi_descripcion: { bsonType: ["string", "null"], maxLength: 200 },
        evi_fecha_hora: { bsonType: "date" },
        tipo_evidencia_nombre: { bsonType: "string" }
      }
    }
  }
});
db.evidencias.createIndex({ evi_codigo: 1 }, { unique: true, name: "ux_evidencias_codigo" });
db.evidencias.createIndex({ rep_codigo: 1, evi_fecha_hora: -1 }, { name: "ix_evidencias_rep_fecha" });

// 2.6 seguimientos (Tabla ERD: SEGUIMIENTO + Extended Reference)
db.createCollection("seguimientos", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion seguimientos",
      required: [
        "_id", "seg_codigo", "rep_codigo", "usu_codigo",
        "est_codigo", "seg_fecha_hora"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        seg_codigo: { bsonType: "int", minimum: 1 },
        rep_codigo: { bsonType: "int", minimum: 1 },
        usu_codigo: { bsonType: "int", minimum: 1 },
        est_codigo: { bsonType: "int", minimum: 1 },
        seg_fecha_hora: { bsonType: "date" },
        seg_observacion: { bsonType: ["string", "null"], maxLength: 500 },
        estado_nombre: { bsonType: "string" },
        est_orden: { bsonType: "int", minimum: 1 },
        responsable_nombre: { bsonType: "string" }
      }
    }
  }
});
db.seguimientos.createIndex({ seg_codigo: 1 }, { unique: true, name: "ux_seguimientos_codigo" });
db.seguimientos.createIndex({ rep_codigo: 1, seg_fecha_hora: -1 }, { name: "ix_seguimientos_rep_fecha" });
db.seguimientos.createIndex({ usu_codigo: 1, est_codigo: 1 }, { name: "ix_seguimientos_usu_est" });

// 2.7 acciones_realizadas (Tabla ERD: ACCION_REALIZADA + Extended Reference)
db.createCollection("acciones_realizadas", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion acciones_realizadas",
      required: [
        "_id", "acc_codigo", "rep_codigo", "usu_codigo",
        "tac_codigo", "acc_descripcion", "acc_fecha_hora"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        acc_codigo: { bsonType: "int", minimum: 1 },
        rep_codigo: { bsonType: "int", minimum: 1 },
        usu_codigo: { bsonType: "int", minimum: 1 },
        tac_codigo: { bsonType: "int", minimum: 1 },
        ent_codigo: { bsonType: ["int", "null"], minimum: 1 },
        acc_descripcion: { bsonType: "string", minLength: 5, maxLength: 500 },
        acc_fecha_hora: { bsonType: "date" },
        acc_resultado: { bsonType: ["string", "null"], maxLength: 300 },
        tipo_accion_nombre: { bsonType: "string" },
        responsable_nombre: { bsonType: "string" },
        entidad_externa_resumen: {
          bsonType: ["object", "null"],
          required: ["ent_codigo", "ent_nombre"],
          properties: {
            ent_codigo: { bsonType: "int" },
            ent_nombre: { bsonType: "string" },
            ent_tipo: { bsonType: ["string", "null"] }
          }
        }
      }
    }
  }
});
db.acciones_realizadas.createIndex({ acc_codigo: 1 }, { unique: true, name: "ux_acciones_codigo" });
db.acciones_realizadas.createIndex({ rep_codigo: 1, acc_fecha_hora: -1 }, { name: "ix_acciones_rep_fecha" });
db.acciones_realizadas.createIndex({ ent_codigo: 1 }, { name: "ix_acciones_entidad" });

// 2.8 evaluaciones_riesgo (Tabla ERD: EVALUACION_RIESGO + Extended Reference)
db.createCollection("evaluaciones_riesgo", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion evaluaciones_riesgo",
      required: [
        "_id", "eva_codigo", "ubi_codigo", "niv_codigo",
        "mia_codigo", "eva_fecha_hora"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        eva_codigo: { bsonType: "int", minimum: 1 },
        ubi_codigo: { bsonType: "int", minimum: 1 },
        niv_codigo: { bsonType: "int", minimum: 1 },
        mia_codigo: { bsonType: "int", minimum: 1 },
        eva_fecha_hora: { bsonType: "date" },
        eva_puntaje: { bsonType: ["double", "int", "decimal", "null"], minimum: 0, maximum: 100 },
        eva_observacion: { bsonType: ["string", "null"], maxLength: 300 },
        nivel_riesgo_resumen: {
          bsonType: "object",
          required: ["niv_codigo", "niv_nombre", "niv_prioridad"],
          properties: {
            niv_codigo: { bsonType: "int" },
            niv_nombre: { enum: ["Bajo", "Medio", "Alto", "Critico"] },
            niv_prioridad: { bsonType: "int" }
          }
        },
        modelo_ia_resumen: {
          bsonType: "object",
          required: ["mia_codigo", "mia_nombre", "mia_version"],
          properties: {
            mia_codigo: { bsonType: "int" },
            mia_nombre: { bsonType: "string" },
            mia_version: { bsonType: "string" }
          }
        }
      }
    }
  }
});
db.evaluaciones_riesgo.createIndex({ eva_codigo: 1 }, { unique: true, name: "ux_evaluaciones_codigo" });
db.evaluaciones_riesgo.createIndex({ ubi_codigo: 1, eva_fecha_hora: -1 }, { name: "ix_evaluaciones_ubi_fecha" });
db.evaluaciones_riesgo.createIndex({ mia_codigo: 1, niv_codigo: 1 }, { name: "ix_evaluaciones_mia_niv" });

// 2.9 notificaciones (Tabla ERD: NOTIFICACION + Extended Reference)
db.createCollection("notificaciones", {
  validationLevel: "strict",
  validationAction: "error",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Esquema de coleccion notificaciones",
      required: [
        "_id", "not_codigo", "usu_codigo", "tno_codigo",
        "not_titulo", "not_mensaje", "not_fecha_hora", "not_leida"
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "int", minimum: 1 },
        not_codigo: { bsonType: "int", minimum: 1 },
        usu_codigo: { bsonType: "int", minimum: 1 },
        rep_codigo: { bsonType: ["int", "null"], minimum: 1 },
        tno_codigo: { bsonType: "int", minimum: 1 },
        not_titulo: { bsonType: "string", minLength: 3, maxLength: 100 },
        not_mensaje: { bsonType: "string", minLength: 5, maxLength: 300 },
        not_fecha_hora: { bsonType: "date" },
        not_leida: { bsonType: "bool" },
        tipo_notificacion_nombre: { bsonType: "string" }
      }
    }
  }
});
db.notificaciones.createIndex({ not_codigo: 1 }, { unique: true, name: "ux_notificaciones_codigo" });
db.notificaciones.createIndex({ usu_codigo: 1, not_leida: 1, not_fecha_hora: -1 }, { name: "ix_notificaciones_usu_leida" });

print("=== 20 colecciones de AlertaRuta con JSON Schema Validation e indices creadas exitosamente ===");
