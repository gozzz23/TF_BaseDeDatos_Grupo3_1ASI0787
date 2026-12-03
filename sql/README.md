# Scripts T-SQL — AlertaRuta (RutaSegura Tech)

Implementación completa de la base de datos relacional **AlertaRuta** en **Microsoft SQL Server (T-SQL)**, generada a partir del diagrama físico [AlertaRuta_1.vuerd](../AlertaRuta_1.vuerd), el informe del proyecto (`RutaSegura Tech`) y los lineamientos y rúbrica del Trabajo Final (`Base_De_Datos_TF_Enunciado.pdf`).

## Estructura de scripts y orden de ejecución

| Orden | Archivo | Contenido |
| :---: | :--- | :--- |
| 0 | `00_ejecutar_todo_alertaruta.sql` | Script maestro (modo `SQLCMD` en SSMS) que ejecuta los 7 archivos en orden. |
| 1 | `01_ddl_crear_bd_alertaruta.sql` | Crea BD `AlertaRuta`, las **20 tablas exactas** del ERD (111 columnas exactas), **24 FKs** y restricciones `UNIQUE`/`CHECK`. |
| 2 | `02_dml_carga_datos_alertaruta.sql` | Carga inicial de **260 registros** realistas (Lima Metropolitana y Callao: UPC, UNFV, TECSUP; 24 reportes, evidencias, seguimientos, acciones, evaluaciones IA y notificaciones). |
| 3 | `03_funciones_alertaruta.sql` | **5 funciones UDF**: 4 escalares (estado actual, horas de atención/SLA, franja horaria, conteo de evidencias) y 1 de tabla en línea (`fn_ReportesPorUbicacion`). |
| 4 | `04_consultas_alertaruta.sql` | **24 consultas T-SQL** simples y directas (3 por cada uno de los 8 integrantes del equipo, según sección 4.4.1 del enunciado). |
| 5 | `05_procedimientos_almacenados_alertaruta.sql` | **6 procedimientos almacenados**: 2 reportes con `HAVING` + subconsultas + `TRY...CATCH` (Criterio 2.1), 2 reportes con `CURSOR` + `IF-ELSE` + `TRY...CATCH` (Criterio 2.2), y 2 transaccionales operativos. |
| 6 | `06_triggers_alertaruta.sql` | **3 triggers de control** (Criterio 2.3): baja lógica en `REPORTE`, validación y notificación automática en `SEGUIMIENTO`, y control de rol en `ACCION_REALIZADA`. |
| 7 | `07_pruebas_alertaruta.sql` | Suite integral de pruebas (casos exitosos y casos de error controlados con `TRY...CATCH` y `ROLLBACK`). |

## Notas de mapeo ERD → MSSQL

1. **Fidelidad 100% con `AlertaRuta_1.vuerd`**: Se respetan exactamente las 20 tablas, 111 columnas, tipos de datos (`INT IDENTITY(1,1)`, `VARCHAR(n)`, `BIT`, `DATETIME`, `DECIMAL(9,6)`, `DECIMAL(10,6)`, `DECIMAL(5,2)`), nulabilidad y valores por defecto.
2. **Completitud referencial (24 FKs)**: Además de las 21 líneas trazadas en `AlertaRuta_1.vuerd`, se incorporaron las 3 llaves foráneas cuyas columnas ya existen en el diagrama físico y se describen explícitamente en el informe:
   - `UBICACION.inst_codigo` → `INSTITUCION.inst_codigo`
   - `ACCION_REALIZADA.usu_codigo` → `USUARIO.usu_codigo`
   - `NOTIFICACION.usu_codigo` → `USUARIO.usu_codigo`
3. **Integridad en SQL Server**: Se evita `ON DELETE CASCADE` para prevenir errores de rutas múltiples en cascada (Error 1785 en MSSQL) y se protege el historial mediante baja lógica (`rep_activo = 0`) con `INSTEAD OF DELETE`.

## Validación local sin servidor SQL

Desde la raíz del proyecto se puede ejecutar el validador local en Python (usa `sqlfluff` y `sqlglot` en el entorno virtual `.venv`):

```powershell
.venv\Scripts\python.exe scripts\validar_tsql.py
```
