/* ============================================================================
   PROYECTO:    AlertaRuta (Startup: RutaSegura Tech)
   CURSO:       1ASI0400 / 1ASI0787 - Base de Datos (UPC)
   ARCHIVO:     00_ejecutar_todo_mongodb.js
   DESCRIPCION: Script maestro para ejecutar toda la implementacion MongoDB en
                orden desde mongosh (ejecutar ubicado dentro de la carpeta
                mongodb/):
                  mongosh 00_ejecutar_todo_mongodb.js
   ============================================================================ */

print(">>> [1/4] Creando 20 colecciones, JSON Schema Validation e indices...");
load("./01_crear_colecciones_y_validacion_alertaruta.js");

print(">>> [2/4] Cargando 260 documentos sincronizados con SQL Server...");
load("./02_carga_datos_alertaruta.js");

print(">>> [3/4] Ejecutando las 16 consultas MongoDB del equipo (2 por integrante)...");
load("./03_consultas_mongodb_alertaruta.js");

print(">>> [4/4] Ejecutando suite integral de pruebas y validacion de esquemas...");
load("./04_pruebas_mongodb_alertaruta.js");

print(">>> EJECUCION COMPLETA DE MONGODB ALERTERUTA FINALIZADA EXITOSAMENTE.");
