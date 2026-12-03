# Scripts MongoDB (NoSQL) — AlertaRuta (RutaSegura Tech)

Implementación completa de la base de datos no relacional **AlertaRuta** en **MongoDB**, alineada a las secciones **3.4**, **4.2.2**, **4.3.2** y **4.4.2** del enunciado del Trabajo Final y a la indicación del docente de modelar **las 20 entidades completas** de [AlertaRuta_1.vuerd](../AlertaRuta_1.vuerd) en MongoDB.

## Estructura de scripts y orden de ejecución (`mongosh`)

| Orden | Archivo | Contenido |
| :---: | :--- | :--- |
| 0 | `00_ejecutar_todo_mongodb.js` | Script maestro (`load(...)`) para ejecutar todo en orden desde `mongosh`. |
| 1 | `01_crear_colecciones_y_validacion_alertaruta.js` | Crea las **20 colecciones**, sus **20 validadores `$jsonSchema`** estrictos (`validationLevel: "strict"`), índices únicos/compuestos y el índice geoespacial `2dsphere`. |
| 2 | `02_carga_datos_alertaruta.js` | Carga **260 documentos** sincronizados 100% con [02_dml_carga_datos_alertaruta.sql](../sql/02_dml_carga_datos_alertaruta.sql). |
| 3 | `03_consultas_mongodb_alertaruta.js` | **16 consultas MongoDB** (2 por cada uno de los 8 integrantes: `find`, filtros sobre arrays embebidos, `aggregate` con `$lookup`, `$unwind`, `$group`, `$bucket`, `$facet` y consulta geoespacial `$geoNear`). |
| 4 | `04_pruebas_mongodb_alertaruta.js` | Pruebas de conteo (20 colecciones / 260 docs), índices, prueba positiva CRUD y **6 pruebas negativas de `$jsonSchema`**. |

## Patrones de modelado de datos NoSQL aplicados (Sección 3.4.3)

Aun manteniendo las **20 colecciones** correspondientes 1:1 a las tablas del ERD (garantizando trazabilidad completa y 0 pérdida de atributos), se aplican cuatro patrones oficiales de MongoDB para optimizar lectura y analítica:

1. **Embedded Document Pattern:** Objeto GeoJSON `geo: { type: "Point", coordinates: [lon, lat] }` embebido en `ubicaciones` para consultas geoespaciales (`2dsphere` / `$geoNear`).
2. **Extended Reference Pattern:** Subdocumentos de resumen (`institucion_resumen`, `rol_resumen`, `distrito_resumen`, `autor_resumen`, `tipo_riesgo_resumen`, `ubicacion_resumen`, `entidad_externa_resumen`, `nivel_riesgo_resumen`, `modelo_ia_resumen`) que evitan `$lookup` repetitivos en pantallas operativas.
3. **Subset Pattern:** Arreglos acotados con los elementos más consultados: `ultimas_evaluaciones[]` (máx. 3) en `ubicaciones` y `ultimos_seguimientos[]` (máx. 3) + `evidencias_resumen[]` en `reportes`, mientras el historial completo permanece en `evaluaciones_riesgo`, `seguimientos` y `evidencias`.
4. **Computed Pattern:** Campos precalculados en `reportes` (`estado_actual`, `franja_horaria`, `total_evidencias`, `total_acciones`, `horas_atencion`) para dashboards y filtros de SLA en tiempo real.

## Diagrama de Documentos (Sección 4.2.2)

```mermaid
flowchart LR
    subgraph Catalogos["11 Colecciones Catalogo"]
        distritos
        tipos_institucion
        roles
        tipos_riesgo
        tipos_evidencia
        estados_reporte
        tipos_accion
        entidades_externas
        niveles_riesgo
        modelos_ia
        tipos_notificacion
    end

    subgraph Operativas["9 Colecciones Operativas + Patrones NoSQL"]
        instituciones["instituciones\n+ tipo_institucion_resumen\n+ distrito_resumen"]
        usuarios["usuarios\n+ institucion_resumen\n+ rol_resumen"]
        ubicaciones["ubicaciones\n+ geo (GeoJSON 2dsphere)\n+ ultimas_evaluaciones[0..3] (Subset)"]
        reportes["reportes\n+ estado_actual, franja_horaria, horas_atencion (Computed)\n+ autor/tipo_riesgo/ubicacion_resumen\n+ evidencias_resumen[], ultimos_seguimientos[0..3] (Subset)"]
        evidencias["evidencias\n+ tipo_evidencia_nombre"]
        seguimientos["seguimientos\n+ estado_nombre, est_orden, responsable_nombre"]
        acciones_realizadas["acciones_realizadas\n+ tipo_accion_nombre\n+ entidad_externa_resumen"]
        evaluaciones_riesgo["evaluaciones_riesgo\n+ nivel_riesgo_resumen\n+ modelo_ia_resumen"]
        notificaciones["notificaciones\n+ tipo_notificacion_nombre"]
    end

    tipos_institucion --> instituciones
    distritos --> instituciones
    distritos --> ubicaciones
    instituciones --> usuarios
    roles --> usuarios
    instituciones --> ubicaciones

    usuarios --> reportes
    tipos_riesgo --> reportes
    ubicaciones --> reportes

    reportes --> evidencias
    tipos_evidencia --> evidencias

    reportes --> seguimientos
    usuarios --> seguimientos
    estados_reporte --> seguimientos

    reportes --> acciones_realizadas
    usuarios --> acciones_realizadas
    tipos_accion --> acciones_realizadas
    entidades_externas -.-> acciones_realizadas

    ubicaciones --> evaluaciones_riesgo
    niveles_riesgo --> evaluaciones_riesgo
    modelos_ia --> evaluaciones_riesgo

    usuarios --> notificaciones
    reportes -.-> notificaciones
    tipos_notificacion --> notificaciones
```

## Validación local sin servidor MongoDB

Desde la raíz del proyecto se puede ejecutar el validador local en Python (usa `Node.js`, `jsonschema` y `mongomock` en `.venv`):

```powershell
.venv\Scripts\python.exe scripts\validar_mongodb.py
```
