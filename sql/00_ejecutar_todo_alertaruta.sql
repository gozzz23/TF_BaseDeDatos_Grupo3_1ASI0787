:ON ERROR EXIT

PRINT N'>>> [1/7] Creando base de datos, tablas, FKs, constraints e indices...';
:r .\01_ddl_crear_bd_alertaruta.sql

PRINT N'>>> [2/7] Cargando datos iniciales de prueba (DML)...';
:r .\02_dml_carga_datos_alertaruta.sql

PRINT N'>>> [3/7] Creando funciones definidas por el usuario (UDF)...';
:r .\03_funciones_alertaruta.sql

PRINT N'>>> [4/7] Ejecutando las 24 consultas del equipo (3 por integrante)...';
:r .\04_consultas_alertaruta.sql

PRINT N'>>> [5/7] Creando procedimientos almacenados (HAVING, Subqueries, Cursores, Transaccionales)...';
:r .\05_procedimientos_almacenados_alertaruta.sql

PRINT N'>>> [6/7] Creando triggers de control...';
:r .\06_triggers_alertaruta.sql

PRINT N'>>> [7/7] Ejecutando suite integral de pruebas...';
:r .\07_pruebas_alertaruta.sql

PRINT N'>>> EJECUCION COMPLETA DE ALERTERUTA FINALIZADA EXITOSAMENTE.';
GO
