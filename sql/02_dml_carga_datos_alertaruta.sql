USE [AlertaRuta];
GO

/* ============================================================================
   1. CARGA DE TABLAS CATALOGO / MAESTRAS (11 TABLAS)
   ============================================================================ */

-- 1.1 DISTRITO (IDs 1..10)
INSERT INTO dbo.DISTRITO (dis_nombre, dis_estado) VALUES
    ('Santiago de Surco', 1),  -- 1
    ('San Miguel',        1),  -- 2
    ('Chorrillos',        1),  -- 3
    ('San Isidro',        1),  -- 4
    ('La Molina',         1),  -- 5
    ('Brena',             1),  -- 6
    ('Villa El Salvador', 1),  -- 7
    ('Magdalena del Mar', 1),  -- 8
    ('Bellavista',        1),  -- 9
    ('Santa Anita',       1);  -- 10
GO

-- 1.2 TIPO_INSTITUCION (IDs 1..4)
INSERT INTO dbo.TIPO_INSTITUCION (tin_nombre, tin_estado) VALUES
    ('Universidad Privada',             1), -- 1
    ('Universidad Publica',             1), -- 2
    ('Instituto Superior Tecnologico',  1), -- 3
    ('Centro Preuniversitario',         1); -- 4
GO

-- 1.3 ROL (IDs 1..4)
INSERT INTO dbo.ROL (rol_nombre, rol_descripcion, rol_estado) VALUES
    ('Estudiante',                  'Registra puntos inseguros, adjunta evidencias y consulta el seguimiento de sus reportes.', 1), -- 1
    ('Personal de Seguridad',       'Revisa, verifica, atiende reportes y registra seguimientos y acciones ejecutadas.',        1), -- 2
    ('Coordinador de Seguridad',    'Supervisa casos prioritarios, gestiona escalamientos y coordina con entidades externas.',  1), -- 3
    ('Administrador Institucional', 'Administra usuarios, ubicaciones, reportes estadisticos y configuracion de la sede.',      1); -- 4
GO

-- 1.4 TIPO_RIESGO (IDs 1..6)
INSERT INTO dbo.TIPO_RIESGO (tip_nombre, tip_descripcion, tip_estado) VALUES
    ('Falta de iluminacion',      'Postes averiados, alumbrado publico deficiente o tramos oscuros en horario nocturno.',         1), -- 1
    ('Robo o hurto',              'Asaltos al paso, arrebato de celulares, mochilas o pertenencias cerca del campus.',            1), -- 2
    ('Infraestructura danada',    'Veredas rotas, buzones sin tapa, pistas deterioradas u obstaculos peligrosos para peatones.',  1), -- 3
    ('Cruce peligroso',           'Intersecciones sin semaforo, falta de senalizacion peatonal o vehiculos a alta velocidad.',    1), -- 4
    ('Actividad sospechosa',      'Presencia reiterada de personas en actitud sospechosa o merodeo en paraderos y accesos.',      1), -- 5
    ('Acoso callejero',           'Incidentes de hostigamiento verbal o fisico a estudiantes durante su trayecto.',               1); -- 6
GO

-- 1.5 TIPO_EVIDENCIA (IDs 1..4)
INSERT INTO dbo.TIPO_EVIDENCIA (tev_nombre, tev_estado) VALUES
    ('Fotografia',           1), -- 1
    ('Video',                1), -- 2
    ('Captura de Camara',    1), -- 3
    ('Documento o Denuncia', 1); -- 4
GO

-- 1.6 ESTADO_REPORTE (IDs 1..5)
INSERT INTO dbo.ESTADO_REPORTE (est_nombre, est_descripcion, est_orden, est_activo) VALUES
    ('Registrado',  'Reporte ingresado por el estudiante y pendiente de revision inicial.',              1, 1), -- 1
    ('En revision', 'Personal de seguridad verifica ubicacion, evidencia y veracidad del incidente.',    2, 1), -- 2
    ('En atencion', 'Caso asignado y con acciones operativas o coordinaciones en ejecucion.',            3, 1), -- 3
    ('Atendido',    'Accion ejecutada; pendiente de verificacion final y conformidad para cierre.',      4, 1), -- 4
    ('Cerrado',     'Incidente verificado y concluido formalmente con registro de cierre.',              5, 1); -- 5
GO

-- 1.7 TIPO_ACCION (IDs 1..6)
INSERT INTO dbo.TIPO_ACCION (tac_nombre, tac_descripcion, tac_estado) VALUES
    ('Verificacion en campo',        'Despliegue de agente de seguridad para inspeccionar el punto reportado.',          1), -- 1
    ('Revision de camaras',          'Analisis de grabaciones CCTV de accesos y perimetro institucional.',               1), -- 2
    ('Refuerzo de patrullaje',       'Incremento de rondas preventivas en horarios de ingreso y salida de clases.',      1), -- 3
    ('Coordinacion municipal',       'Solicitud formal a serenazgo o gerencia de obras/alumbrado de la municipalidad.',  1), -- 4
    ('Reporte a empresa electrica',  'Gestion de ticket tecnico para reparacion de alumbrado publico.',                  1), -- 5
    ('Senalizacion preventiva',      'Instalacion temporal de avisos o alerta preventiva a la comunidad estudiantil.',   1); -- 6
GO

-- 1.8 ENTIDAD_EXTERNA (IDs 1..6)
INSERT INTO dbo.ENTIDAD_EXTERNA (ent_nombre, ent_tipo, ent_estado) VALUES
    ('Serenazgo de Santiago de Surco',   'Municipalidad / Serenazgo', 1), -- 1
    ('Serenazgo de San Miguel',          'Municipalidad / Serenazgo', 1), -- 2
    ('Serenazgo de Chorrillos',          'Municipalidad / Serenazgo', 1), -- 3
    ('Policia Nacional del Peru - PNP',  'Fuerza Policial',           1), -- 4
    ('Luz del Sur',                      'Empresa de Servicios',      1), -- 5
    ('Municipalidad de Brena',           'Municipalidad / Obras',     1); -- 6
GO

-- 1.9 NIVEL_RIESGO (IDs 1..4)
INSERT INTO dbo.NIVEL_RIESGO (niv_nombre, niv_descripcion, niv_prioridad, niv_estado) VALUES
    ('Bajo',    'Incidencia aislada o controlada; requiere monitoreo rutinario.',                    1, 1), -- 1
    ('Medio',   'Riesgo moderado con recurrencia ocasional; requiere acciones preventivas.',         2, 1), -- 2
    ('Alto',    'Zona con incidentes frecuentes o impacto directo; requiere atencion prioritaria.',  3, 1), -- 3
    ('Critico', 'Punto critico reincidente con alto peligro; requiere intervencion inmediata.',      4, 1); -- 4
GO

-- 1.10 MODELO_IA (IDs 1..4)
INSERT INTO dbo.MODELO_IA (mia_nombre, mia_version, mia_descripcion, mia_estado) VALUES
    ('Evaluacion Manual Seguridad',    '1.0', 'Clasificacion realizada directamente por el coordinador de seguridad.',                  1), -- 1
    ('Motor Reglas AlertaRuta',        '1.2', 'Reglas heuristicas basadas en frecuencia, franja nocturna y tipo de riesgo.',           1), -- 2
    ('AlertaRuta RiskPredict ML',      '2.0', 'Modelo supervisado Random Forest entrenado con historico de ubicaciones y horarios.',   1), -- 3
    ('AlertaRuta SpatioTemporal GNN',  '2.1', 'Modelo espacio-temporal para estimacion dinamica de puntos criticos urbanos.',          1); -- 4
GO

-- 1.11 TIPO_NOTIFICACION (IDs 1..5)
INSERT INTO dbo.TIPO_NOTIFICACION (tno_nombre, tno_descripcion, tno_estado) VALUES
    ('Confirmacion de registro', 'Notifica al estudiante que su reporte fue registrado en AlertaRuta.',        1), -- 1
    ('Cambio de estado',         'Informa actualizacion de estado en el flujo de atencion del reporte.',       1), -- 2
    ('Nueva accion registrada',  'Comunica que el equipo de seguridad ejecuto una accion sobre el caso.',      1), -- 3
    ('Cierre de reporte',        'Notifica el cierre formal del reporte y el resultado obtenido.',             1), -- 4
    ('Alerta preventiva de zona','Advierte a la comunidad sobre incremento del nivel de riesgo en una ruta.',  1); -- 5
GO

/* ============================================================================
   2. CARGA DE TABLAS PRINCIPALES / TRANSACCIONALES (9 TABLAS)
   ============================================================================ */

-- 2.1 INSTITUCION (IDs 1..5)
INSERT INTO dbo.INSTITUCION (tin_codigo, dis_codigo, inst_nombre, inst_direccion, inst_correo, inst_telefono, inst_estado) VALUES
    (1, 1, 'UPC - Campus Monterrico',                  'Prolongacion Primavera 2390, Monterrico',  'seguridad.monterrico@upc.edu.pe', '01-3133333', 1), -- 1
    (1, 2, 'UPC - Campus San Miguel',                  'Av. La Marina 2810, San Miguel',           'seguridad.sanmiguel@upc.edu.pe',  '01-3133334', 1), -- 2
    (1, 3, 'UPC - Campus Villa',                       'Av. Alameda San Marcos cuadra 2, Villa',   'seguridad.villa@upc.edu.pe',      '01-3133335', 1), -- 3
    (2, 6, 'Universidad Nacional Federico Villarreal', 'Av. Oscar R. Benavides 450, Cercado/Brena','seguridad@unfv.edu.pe',           '01-7480888', 1), -- 4
    (3, 10,'TECSUP - Campus Santa Anita',              'Av. Cascanueces 2221, Santa Anita',        'seguridad@tecsup.edu.pe',         '01-3173900', 1); -- 5
GO

-- 2.2 USUARIO (IDs 1..16)
-- Incluye estudiantes, personal de seguridad, coordinadores y administradores
INSERT INTO dbo.USUARIO (inst_codigo, rol_codigo, usu_nombres, usu_apellidos, usu_correo, usu_telefono, usu_contrasena, usu_fecha_registro, usu_estado) VALUES
    -- Estudiantes (rol_codigo = 1) -> IDs 1..8
    (1, 1, 'Kenn James',       'Malca Ramirez',       'u20251k440@upc.edu.pe',      '987654301', 'SHA256$demo_hash_01', '2026-08-15 09:00:00', 'Activo'), -- 1
    (1, 1, 'Carlos Zahid',     'Padilla Rosales',     'u20251d577@upc.edu.pe',      '987654302', 'SHA256$demo_hash_02', '2026-08-16 10:15:00', 'Activo'), -- 2
    (1, 1, 'Gonzalo Eduardo',  'Becerra Cusirramos',  'u202517627@upc.edu.pe',      '987654303', 'SHA256$demo_hash_03', '2026-08-17 11:30:00', 'Activo'), -- 3
    (2, 1, 'Joseph Smith',     'Ponce Galarza',       'u202516816@upc.edu.pe',      '987654304', 'SHA256$demo_hash_04', '2026-08-18 14:20:00', 'Activo'), -- 4
    (2, 1, 'Sebastian',        'Nunez Huamanyalli',   'u20241i827@upc.edu.pe',      '987654305', 'SHA256$demo_hash_05', '2026-08-19 16:45:00', 'Activo'), -- 5
    (3, 1, 'Marcelo Stefano',  'Garcia Dioses',       'u202511764@upc.edu.pe',      '987654306', 'SHA256$demo_hash_06', '2026-08-20 08:50:00', 'Activo'), -- 6
    (4, 1, 'Jaime',            'Flores Quispe',       'jflores@unfv.edu.pe',        '987654307', 'SHA256$demo_hash_07', '2026-08-22 12:10:00', 'Activo'), -- 7
    (5, 1, 'Tristan',          'Garcia Paredes',      'tgarcia@tecsup.edu.pe',      '987654308', 'SHA256$demo_hash_08', '2026-08-25 15:00:00', 'Activo'), -- 8
    -- Personal de Seguridad (rol_codigo = 2) -> IDs 9..12
    (1, 2, 'Andy',             'Anaya Avila',         'aanaya@upc.edu.pe',          '998111201', 'SHA256$demo_hash_09', '2026-08-10 08:00:00', 'Activo'), -- 9
    (2, 2, 'Denzel Patrick',   'Pardo Tisnado',       'dpardo@upc.edu.pe',          '998111202', 'SHA256$demo_hash_10', '2026-08-10 08:05:00', 'Activo'), -- 10
    (3, 2, 'Cesar Jeremy',     'Alfaro Anaya',        'calfaro@upc.edu.pe',         '998111203', 'SHA256$demo_hash_11', '2026-08-10 08:10:00', 'Activo'), -- 11
    (4, 2, 'Luis Alberto',     'Rojas Mendoza',       'lrojas@unfv.edu.pe',         '998111204', 'SHA256$demo_hash_12', '2026-08-11 08:00:00', 'Activo'), -- 12
    -- Coordinadores de Seguridad (rol_codigo = 3) -> IDs 13..14
    (1, 3, 'Javier',           'Dioses Salazar',      'jdioses@upc.edu.pe',         '998222301', 'SHA256$demo_hash_13', '2026-08-01 09:00:00', 'Activo'), -- 13
    (5, 3, 'Rosa Elena',       'Caceres Navarro',     'rcaceres@tecsup.edu.pe',     '998222302', 'SHA256$demo_hash_14', '2026-08-05 09:30:00', 'Activo'), -- 14
    -- Administradores Institucionales (rol_codigo = 4) -> IDs 15..16
    (1, 4, 'Walter Juan',      'Requejo Chaname',     'wrequejo@upc.edu.pe',        '998333401', 'SHA256$demo_hash_15', '2026-08-01 08:00:00', 'Activo'), -- 15
    (4, 4, 'Patricia',         'Vega Morales',        'pvega@unfv.edu.pe',          '998333402', 'SHA256$demo_hash_16', '2026-08-02 08:00:00', 'Inactivo'); -- 16
GO

-- 2.3 UBICACION (IDs 1..12)
-- Puntos inseguros alrededor de los campus (coordenadas reales de Lima)
INSERT INTO dbo.UBICACION (inst_codigo, dis_codigo, ubi_direccion, ubi_latitud, ubi_longitud, ubi_referencia) VALUES
    (1, 1, 'Paradero Primavera - Puerta Principal UPC',   -12.104065, -76.962903, 'Frente al puente peatonal de Prolongacion Primavera'),      -- 1
    (1, 1, 'Jr. Alonso de Molina cuadra 16',              -12.102850, -76.964720, 'Tramo lateral hacia paradero de colectivos, poca luz'),      -- 2
    (1, 1, 'Cruce Av. Primavera con Av. Encalada',        -12.105910, -76.970150, 'Interseccion congestionada en hora punta nocturna'),         -- 3
    (1, 5, 'Av. Raul Ferrero cuadra 11',                  -12.099840, -76.956300, 'Ruta de acceso desde La Molina hacia Monterrico'),           -- 4
    (2, 2, 'Av. La Marina cuadra 28 - Paradero UPC',      -12.076712, -77.093518, 'Salida principal hacia Av. Universitaria'),                  -- 5
    (2, 2, 'Calle Rafael Escardo cuadra 4',               -12.077950, -77.095410, 'Vereda estrecha con luminaria intermitente'),                -- 6
    (2, 8, 'Av. Brasil cruce con Av. Javier Prado Oeste', -12.091420, -77.069180, 'Paradero intermedio usado por estudiantes de San Miguel'),   -- 7
    (3, 3, 'Av. Alameda San Marcos cuadra 2',             -12.197320, -77.008940, 'Tramo descampado frente al ingreso vehicular Campus Villa'), -- 8
    (3, 3, 'Cruce Av. Huaylas con Alameda Sur',           -12.192410, -77.012850, 'Paradero principal de retorno hacia Chorrillos/Surco'),      -- 9
    (4, 6, 'Av. Colonial cuadra 4 - Paradero UNFV',       -12.049310, -77.049760, 'Zona comercial de alto transito peatonal'),                  -- 10
    (4, 6, 'Jr. Zorritos cuadra 2',                       -12.050890, -77.048120, 'Calle paralela con veredas deterioradas y poca vigilancia'), -- 11
    (5, 10,'Av. Cascanueces cuadra 22 - Acceso TECSUP',   -12.044280, -76.952640, 'Ingreso norte cercano a zona industrial de Santa Anita');    -- 12
GO

-- 2.4 REPORTE (IDs 1..24)
-- Distribuidos en octubre-noviembre 2026, cubriendo distintas franjas horarias, tipos de riesgo y recurrencia
INSERT INTO dbo.REPORTE (usu_codigo, tip_codigo, ubi_codigo, rep_descripcion, rep_fecha_hora, rep_activo) VALUES
    -- UPC Monterrico (Ubicaciones 1..4) -> Alta recurrencia en ubi_codigo 1 y 2
    (1, 1, 2, 'Tres postes apagados consecutivos en Jr. Alonso de Molina al salir de clases nocturnas.',      '2026-10-05 21:15:00', 1), -- 1
    (2, 2, 1, 'Arrebato de celular a estudiante esperando bus en el paradero de Primavera.',                   '2026-10-07 20:40:00', 1), -- 2
    (3, 4, 3, 'Vehiculos giran sin respetar el cruce peatonal en Primavera con Encalada.',                   '2026-10-09 18:30:00', 1), -- 3
    (1, 2, 2, 'Intento de robo a dos alumnos en tramo oscuro de Alonso de Molina.',                          '2026-10-12 22:05:00', 1), -- 4
    (2, 1, 2, 'Persiste falla de alumbrado publico en Jr. Alonso de Molina pese a aviso previo.',            '2026-10-18 21:50:00', 1), -- 5
    (3, 5, 1, 'Dos sujetos en motocicleta merodeando el paradero de Primavera durante salida de clases.',    '2026-10-22 21:10:00', 1), -- 6
    (1, 3, 4, 'Buzon sin tapa y vereda agrietada en Av. Raul Ferrero dificultando paso peatonal.',           '2026-10-25 08:20:00', 1), -- 7
    (2, 2, 1, 'Robo de mochila en paradero Primavera durante congestion nocturna.',                          '2026-11-02 20:55:00', 1), -- 8
    (3, 1, 2, 'Luminaria reparada volvio a fallar dejando oscura la esquina hacia el campus.',               '2026-11-10 21:30:00', 1), -- 9
    (1, 5, 1, 'Persona sospechosa fotografiando horarios de salida de estudiantes en puente peatonal.',      '2026-11-26 19:45:00', 1), -- 10 (Reciente - En revision)
    -- UPC San Miguel (Ubicaciones 5..7) -> Alta recurrencia en ubi_codigo 5
    (4, 2, 5, 'Hurto de celular al abordar corredor rojo en Av. La Marina cuadra 28.',                       '2026-10-06 19:20:00', 1), -- 11
    (5, 1, 6, 'Calle Rafael Escardo completamente oscura desde las 7 pm por farola danada.',                 '2026-10-10 20:10:00', 1), -- 12
    (4, 4, 5, 'Autos invaden crucero peatonal frente a la salida de UPC San Miguel.',                        '2026-10-15 13:15:00', 1), -- 13
    (5, 6, 6, 'Incidente de acoso verbal a estudiante en Calle Rafael Escardo camino al paradero.',          '2026-10-20 21:40:00', 1), -- 14
    (4, 2, 5, 'Segundo arrebato reportado esta semana en paradero de Av. La Marina.',                        '2026-11-05 20:25:00', 1), -- 15
    (5, 5, 7, 'Grupo sospechoso merodeando paradero de Av. Brasil en horario de madrugada.',                 '2026-11-24 05:30:00', 1), -- 16 (Reciente - En atencion)
    -- UPC Villa (Ubicaciones 8..9)
    (6, 1, 8, 'Tramo sin iluminacion en Av. Alameda San Marcos frente al ingreso vehicular.',                '2026-10-11 21:00:00', 1), -- 17
    (6, 2, 8, 'Asalto al paso a estudiante caminando hacia paradero de Alameda Sur.',                        '2026-10-28 21:35:00', 1), -- 18
    (6, 4, 9, 'Falta semaforo operativo en cruce Huaylas con Alameda Sur, riesgo de atropello.',             '2026-11-12 07:45:00', 1), -- 19
    (6, 1, 8, 'Zona descampada de Alameda San Marcos sigue sin luz artificial en la noche.',                 '2026-11-28 20:15:00', 1), -- 20 (Reciente - Registrado)
    -- UNFV Brena (Ubicaciones 10..11)
    (7, 3, 11,'Veredas rotas y desmonte obstruyendo el paso en Jr. Zorritos cuadra 2.',                      '2026-10-14 09:30:00', 1), -- 21
    (7, 2, 10,'Robo de bicicleta estacionada cerca del paradero de Av. Colonial.',                           '2026-11-01 17:40:00', 1), -- 22
    (7, 5, 10,'Presencia de sujetos sospechosos en puerta secundaria durante turno noche.',                  '2026-11-29 21:00:00', 1), -- 23 (Reciente - Registrado)
    -- TECSUP Santa Anita (Ubicacion 12)
    (8, 1, 12,'Acceso norte de Av. Cascanueces con iluminacion deficiente y poca presencia policial.',       '2026-11-15 22:10:00', 1); -- 24
GO

-- 2.5 EVIDENCIA (IDs 1..20)
INSERT INTO dbo.EVIDENCIA (rep_codigo, tev_codigo, evi_archivo, evi_descripcion, evi_fecha_hora) VALUES
    (1,  1, '/evidencias/2026/10/rep01_postes_apagados.jpg',      'Foto de postes apagados en Jr. Alonso de Molina',     '2026-10-05 21:16:00'),
    (2,  3, '/evidencias/2026/10/rep02_camara_primavera.mp4',     'Captura CCTV de ingreso principal UPC Monterrico',    '2026-10-07 21:30:00'),
    (3,  1, '/evidencias/2026/10/rep03_cruce_encalada.jpg',       'Fotografia de congestion y falta de pase peatonal',   '2026-10-09 18:32:00'),
    (4,  1, '/evidencias/2026/10/rep04_tramo_oscuro.jpg',         'Foto nocturna del tramo sin visibilidad',             '2026-10-12 22:08:00'),
    (4,  4, '/evidencias/2026/10/rep04_denuncia_comisaria.pdf',   'Copia de denuncia policial preventiva',               '2026-10-13 10:00:00'),
    (5,  1, '/evidencias/2026/10/rep05_reincidencia_luz.jpg',     'Segunda evidencia de alumbrado averiado',             '2026-10-18 21:52:00'),
    (6,  2, '/evidencias/2026/10/rep06_moto_sospechosa.mp4',      'Video corto de moto circulando lento en paradero',    '2026-10-22 21:12:00'),
    (7,  1, '/evidencias/2026/10/rep07_buzon_sin_tapa.jpg',       'Fotografia del buzon abierto en vereda',              '2026-10-25 08:22:00'),
    (8,  3, '/evidencias/2026/11/rep08_cctv_paradero.jpg',        'Fotograma CCTV del momento del hurto',                '2026-11-02 22:00:00'),
    (9,  1, '/evidencias/2026/11/rep09_luminaria_falla.jpg',      'Foto de luminaria nuevamente fuera de servicio',      '2026-11-10 21:33:00'),
    (10, 1, '/evidencias/2026/11/rep10_puente_primavera.jpg',     'Ubicacion exacta en puente peatonal',                 '2026-11-26 19:48:00'),
    (11, 3, '/evidencias/2026/10/rep11_cctv_lamarina.mp4',        'Grabacion de camara exterior Av. La Marina',          '2026-10-06 20:15:00'),
    (12, 1, '/evidencias/2026/10/rep12_escardo_oscura.jpg',       'Foto de calle Rafael Escardo sin luz',                '2026-10-10 20:12:00'),
    (13, 2, '/evidencias/2026/10/rep13_cruce_lamarina.mp4',       'Video de autos sin respetar semaforo',                '2026-10-15 13:18:00'),
    (15, 4, '/evidencias/2026/11/rep15_parte_serenazgo.pdf',      'Parte de ocurrencia emitido por Serenazgo',           '2026-11-06 09:00:00'),
    (17, 1, '/evidencias/2026/10/rep17_alameda_oscura.jpg',       'Foto nocturna del ingreso Campus Villa',              '2026-10-11 21:05:00'),
    (18, 4, '/evidencias/2026/10/rep18_denuncia_villa.pdf',       'Denuncia registrada en comisaria de Villa',           '2026-10-29 11:20:00'),
    (21, 1, '/evidencias/2026/10/rep21_vereda_zorritos.jpg',      'Foto de vereda rota y desmonte en Jr. Zorritos',      '2026-10-14 09:35:00'),
    (22, 1, '/evidencias/2026/11/rep22_zona_bicicleta.jpg',       'Foto del punto donde fue sustraida la bicicleta',     '2026-11-01 17:45:00'),
    (24, 1, '/evidencias/2026/11/rep24_cascanueces_noche.jpg',    'Foto de acceso norte TECSUP en horario nocturno',     '2026-11-15 22:15:00');
GO

-- 2.6 SEGUIMIENTO (Historial de estados por reporte)
-- Estados: 1=Registrado, 2=En revision, 3=En atencion, 4=Atendido, 5=Cerrado
INSERT INTO dbo.SEGUIMIENTO (rep_codigo, usu_codigo, est_codigo, seg_fecha_hora, seg_observacion) VALUES
    -- Rep 1 (Cerrado en 42h)
    (1,  1,  1, '2026-10-05 21:15:00', 'Reporte ingresado por estudiante.'),
    (1,  9,  2, '2026-10-06 08:30:00', 'Verificado en ronda matutina; tres postes sin energia.'),
    (1,  13, 3, '2026-10-06 11:00:00', 'Ticket registrado con Luz del Sur y serenazgo.'),
    (1,  13, 5, '2026-10-07 15:15:00', 'Alumbrado restablecido temporalmente; caso cerrado.'),
    -- Rep 2 (Cerrado en 36h)
    (2,  2,  1, '2026-10-07 20:40:00', 'Reporte ingresado por estudiante.'),
    (2,  9,  2, '2026-10-07 21:20:00', 'Se revisaron camaras exteriores y se tomo declaracion.'),
    (2,  13, 3, '2026-10-08 09:00:00', 'Se solicito patrullaje permanente a Serenazgo de Surco.'),
    (2,  13, 5, '2026-10-09 08:40:00', 'Unidad de serenazgo asignada en horario nocturno; cerrado.'),
    -- Rep 3 (Cerrado en 60h)
    (3,  3,  1, '2026-10-09 18:30:00', 'Reporte ingresado por estudiante.'),
    (3,  9,  2, '2026-10-10 09:00:00', 'Inspeccion de cruce realizada en hora punta.'),
    (3,  13, 5, '2026-10-12 06:30:00', 'Personal de transito apoyo en hora punta; cerrado.'),
    -- Rep 4 (Cerrado en 50h)
    (4,  1,  1, '2026-10-12 22:05:00', 'Reporte ingresado por estudiante.'),
    (4,  9,  2, '2026-10-13 07:45:00', 'Caso priorizado por reincidencia en Jr. Alonso de Molina.'),
    (4,  13, 3, '2026-10-13 10:30:00', 'Coordinacion con PNP y ronda interna reforzada.'),
    (4,  13, 5, '2026-10-15 00:05:00', 'Se establecio escolta peatonal a las 22:00; caso cerrado.'),
    -- Rep 5 (Cerrado en 78h - excedio SLA de 72h)
    (5,  2,  1, '2026-10-18 21:50:00', 'Reporte ingresado por reincidencia de alumbrado.'),
    (5,  9,  2, '2026-10-19 09:00:00', 'Confirmada nueva falla en transformador de la cuadra.'),
    (5,  13, 3, '2026-10-19 14:00:00', 'Reiteracion de reclamo tecnico a Luz del Sur.'),
    (5,  13, 5, '2026-10-22 03:50:00', 'Cuadrilla tecnica reemplazo luminarias; cerrado.'),
    -- Rep 6 (Cerrado en 24h)
    (6,  3,  1, '2026-10-22 21:10:00', 'Reporte ingresado por estudiante.'),
    (6,  9,  2, '2026-10-22 21:30:00', 'Alerta inmediata a personal en puerta Primavera.'),
    (6,  9,  5, '2026-10-23 21:10:00', 'Patrullaje disuasivo sin nuevas incidencias; cerrado.'),
    -- Rep 7 (Atendido - pendiente verificacion final)
    (7,  1,  1, '2026-10-25 08:20:00', 'Reporte ingresado por estudiante.'),
    (7,  9,  2, '2026-10-25 11:00:00', 'Se coloco cono de advertencia temporal.'),
    (7,  13, 3, '2026-10-26 09:00:00', 'Derivado a gerencia de obras municipales.'),
    (7,  13, 4, '2026-10-28 16:00:00', 'Tapa provisional instalada; pendiente inspeccion final.'),
    -- Rep 8 (Cerrado en 40h)
    (8,  2,  1, '2026-11-02 20:55:00', 'Reporte ingresado por estudiante.'),
    (8,  9,  2, '2026-11-03 08:00:00', 'Revision de grabaciones CCTV entregada a PNP.'),
    (8,  13, 5, '2026-11-04 12:55:00', 'Refuerzo de agente fijo en paradero Primavera; cerrado.'),
    -- Rep 9 (En atencion - abierto)
    (9,  3,  1, '2026-11-10 21:30:00', 'Reporte ingresado por nueva falla de luminaria.'),
    (9,  9,  2, '2026-11-11 08:15:00', 'Confirmada reincidencia en el mismo poste.'),
    (9,  13, 3, '2026-11-12 10:00:00', 'En espera de cuadrilla definitiva de Luz del Sur.'),
    -- Rep 10 (En revision - abierto reciente)
    (10, 1,  1, '2026-11-26 19:45:00', 'Reporte ingresado por estudiante.'),
    (10, 9,  2, '2026-11-27 09:00:00', 'Revisando grabaciones de camaras del puente peatonal.'),
    -- Rep 11 (Cerrado en 30h)
    (11, 4,  1, '2026-10-06 19:20:00', 'Reporte ingresado por estudiante.'),
    (11, 10, 2, '2026-10-06 20:00:00', 'Verificacion CCTV de salida Av. La Marina.'),
    (11, 10, 5, '2026-10-08 01:20:00', 'Serenazgo San Miguel asigno patrulla fija; cerrado.'),
    -- Rep 12 (Cerrado en 66h)
    (12, 5,  1, '2026-10-10 20:10:00', 'Reporte ingresado por estudiante.'),
    (12, 10, 2, '2026-10-11 08:30:00', 'Inspeccion en Calle Rafael Escardo realizada.'),
    (12, 10, 3, '2026-10-11 11:00:00', 'Reportado a municipalidad y empresa electrica.'),
    (12, 10, 5, '2026-10-13 14:10:00', 'Farola reemplazada; iluminacion normalizada.'),
    -- Rep 13 (Cerrado en 28h)
    (13, 4,  1, '2026-10-15 13:15:00', 'Reporte ingresado por estudiante.'),
    (13, 10, 2, '2026-10-15 15:00:00', 'Confirmada congestion vehicular en cruce peatonal.'),
    (13, 10, 5, '2026-10-16 17:15:00', 'Se coordino apoyo vial en hora de salida; cerrado.'),
    -- Rep 14 (Cerrado en 20h)
    (14, 5,  1, '2026-10-20 21:40:00', 'Reporte ingresado por estudiante.'),
    (14, 10, 2, '2026-10-20 22:00:00', 'Atencion inmediata y acompanamiento a la estudiante.'),
    (14, 10, 5, '2026-10-21 17:40:00', 'Se implemento ronda peatonal nocturna; caso cerrado.'),
    -- Rep 15 (Atendido)
    (15, 4,  1, '2026-11-05 20:25:00', 'Reporte ingresado por segundo arrebato en la zona.'),
    (15, 10, 2, '2026-11-05 21:00:00', 'Revision de evidencia y parte de serenazgo.'),
    (15, 10, 3, '2026-11-06 10:00:00', 'Coordinacion con PNP San Miguel para operativo.'),
    (15, 10, 4, '2026-11-07 18:00:00', 'Operativo preventivo ejecutado; en evaluacion de cierre.'),
    -- Rep 16 (En atencion - abierto)
    (16, 5,  1, '2026-11-24 05:30:00', 'Reporte ingresado en horario de madrugada.'),
    (16, 10, 2, '2026-11-24 08:00:00', 'Alerta compartida con serenazgo del sector.'),
    (16, 10, 3, '2026-11-25 09:30:00', 'Monitoreo continuo en horario de 05:00 a 07:00.'),
    -- Rep 17 (Cerrado en 84h - excedio SLA)
    (17, 6,  1, '2026-10-11 21:00:00', 'Reporte ingresado por estudiante.'),
    (17, 11, 2, '2026-10-12 08:00:00', 'Confirmada oscuridad en tramo Alameda San Marcos.'),
    (17, 11, 3, '2026-10-12 13:00:00', 'Gestion con Luz del Sur y Serenazgo de Chorrillos.'),
    (17, 11, 5, '2026-10-15 09:00:00', 'Reflector temporal instalado por campus; cerrado.'),
    -- Rep 18 (Cerrado en 45h)
    (18, 6,  1, '2026-10-28 21:35:00', 'Reporte ingresado por asalto al paso.'),
    (18, 11, 2, '2026-10-29 07:30:00', 'Contacto con estudiante y revision de perimetro.'),
    (18, 11, 3, '2026-10-29 12:00:00', 'Coordinacion con comisaria de Villa.'),
    (18, 11, 5, '2026-10-30 18:35:00', 'Patrullaje conjunto establecido en salidas nocturnas.'),
    -- Rep 19 (En atencion - abierto)
    (19, 6,  1, '2026-11-12 07:45:00', 'Reporte ingresado por semaforo inoperativo.'),
    (19, 11, 2, '2026-11-12 10:30:00', 'Verificado en campo; riesgo alto para peatones.'),
    (19, 11, 3, '2026-11-13 09:00:00', 'Oficio enviado a municipalidad de Chorrillos.'),
    -- Rep 20 (Registrado - abierto reciente)
    (20, 6,  1, '2026-11-28 20:15:00', 'Reporte ingresado por estudiante; pendiente de revision.'),
    -- Rep 21 (Cerrado en 96h - obra municipal)
    (21, 7,  1, '2026-10-14 09:30:00', 'Reporte ingresado por estudiante UNFV.'),
    (21, 12, 2, '2026-10-14 14:00:00', 'Inspeccion de vereda y registro fotografico.'),
    (21, 12, 3, '2026-10-15 10:00:00', 'Solicitud de retiro de desmonte a Municipalidad de Brena.'),
    (21, 12, 5, '2026-10-18 09:30:00', 'Desmonte retirado y paso habilitado; cerrado.'),
    -- Rep 22 (En atencion - abierto)
    (22, 7,  1, '2026-11-01 17:40:00', 'Reporte ingresado por robo de bicicleta.'),
    (22, 12, 2, '2026-11-02 08:30:00', 'Revision de camaras de acceso principal.'),
    (22, 12, 3, '2026-11-03 11:00:00', 'Denuncia derivada a PNP del sector.'),
    -- Rep 23 (Registrado - abierto reciente)
    (23, 7,  1, '2026-11-29 21:00:00', 'Reporte ingresado por estudiante; pendiente de revision.'),
    -- Rep 24 (En revision - abierto)
    (24, 8,  1, '2026-11-15 22:10:00', 'Reporte ingresado por estudiante TECSUP.'),
    (24, 14, 2, '2026-11-16 09:00:00', 'Evaluacion inicial de iluminacion en Av. Cascanueces.');
GO

-- 2.7 ACCION_REALIZADA (IDs 1..18)
INSERT INTO dbo.ACCION_REALIZADA (rep_codigo, usu_codigo, tac_codigo, ent_codigo, acc_descripcion, acc_fecha_hora, acc_resultado) VALUES
    (1,  13, 5, 5, 'Generacion de ticket de emergencia LS-2026-8841 por postes apagados.',             '2026-10-06 11:15:00', 'Atendido temporalmente en 28 horas'),
    (2,  9,  2, NULL, 'Extraccion de clips CCTV del paradero Primavera entre 20:30 y 20:50.',          '2026-10-07 21:45:00', 'Video preservado como evidencia'),
    (2,  13, 4, 1, 'Coordinacion con Serenazgo de Surco para unidad movil fija en salida nocturna.',   '2026-10-08 09:30:00', 'Patrullero asignado de 19:00 a 22:30'),
    (3,  9,  1, NULL, 'Inspeccion presencial de flujo vehicular en cruce Primavera con Encalada.',     '2026-10-10 09:15:00', 'Se documento falta de respeto al cruce'),
    (4,  13, 4, 4, 'Envio de informe de reincidencia a comisaria de Monterrico (PNP).',                '2026-10-13 10:45:00', 'Rondas policiales incrementadas'),
    (4,  9,  3, NULL, 'Despliegue de agente interno para acompanamiento grupal en salida 22:00.',      '2026-10-13 21:45:00', 'Sin incidentes en los siguientes 7 dias'),
    (5,  13, 5, 5, 'Reiteracion formal de reclamo tecnico por reincidencia en Alonso de Molina.',      '2026-10-19 14:30:00', 'Cuadrilla reemplazo luminarias LED'),
    (6,  9,  3, NULL, 'Ronda disuasiva inmediata alrededor del puente peatonal Primavera.',            '2026-10-22 21:35:00', 'Sujetos se retiraron de la zona'),
    (7,  9,  6, NULL, 'Colocacion de conos reflectivos y cinta de peligro alrededor del buzon.',       '2026-10-25 11:20:00', 'Riesgo de caida mitigado temporalmente'),
    (8,  13, 2, 4, 'Entrega de grabacion CCTV a policia para identificacion de sospechoso.',           '2026-11-03 11:00:00', 'Incorporado a carpeta policial'),
    (9,  13, 5, 5, 'Escalado de ticket LS-2026-9912 por falla recurrente de poste.',                   '2026-11-12 10:30:00', 'Pendiente ejecucion definitiva'),
    (11, 10, 4, 2, 'Solicitud de punto fijo de Serenazgo San Miguel en Av. La Marina cuadra 28.',      '2026-10-07 09:00:00', 'Aceptado para horario de 18:30 a 22:00'),
    (12, 10, 5, 5, 'Reporte de luminaria apagada en Calle Rafael Escardo cuadra 4.',                   '2026-10-11 11:20:00', 'Luminaria reparada el 13/10'),
    (14, 10, 3, NULL, 'Implementacion de patrullaje a pie por Calle Rafael Escardo turno noche.',      '2026-10-21 19:00:00', 'Estudiantes reportan mayor seguridad'),
    (15, 10, 4, 4, 'Operativo preventivo conjunto con PNP San Miguel en paraderos de La Marina.',      '2026-11-06 19:30:00', 'Control de identidad ejecutado'),
    (17, 11, 4, 3, 'Coordinacion con Serenazgo de Chorrillos y colocacion de reflector campus.',       '2026-10-13 15:00:00', 'Iluminacion perimetral reforzada'),
    (18, 11, 4, 4, 'Mesa de coordinacion con Comisaria de Villa por asaltos nocturnos.',               '2026-10-29 15:30:00', 'Patrullaje conjunto acordado'),
    (21, 12, 4, 6, 'Oficio dirigido a Municipalidad de Brena solicitando limpieza de desmonte.',       '2026-10-15 10:30:00', 'Cuadrilla municipal libero la vereda');
GO

-- 2.8 EVALUACION_RIESGO (IDs 1..16)
-- Incluye historial de evaluaciones (evolucion en el tiempo) usando distintos modelos IA y manuales
INSERT INTO dbo.EVALUACION_RIESGO (ubi_codigo, niv_codigo, mia_codigo, eva_fecha_hora, eva_puntaje, eva_observacion) VALUES
    (1,  3, 2, '2026-10-10 00:00:00', 74.50, 'Incremento de hurtos en horario nocturno 20:00-22:00.'),
    (1,  4, 3, '2026-11-05 00:00:00', 88.20, 'Alta reincidencia de robos y merodeo en paradero Primavera.'),
    (1,  4, 4, '2026-11-27 00:00:00', 91.40, 'Modelo GNN confirma punto critico prioritario en salida nocturna.'),
    (2,  3, 2, '2026-10-15 00:00:00', 79.00, 'Combinacion de baja iluminacion e intento de robo.'),
    (2,  4, 3, '2026-11-12 00:00:00', 89.60, 'Falla reiterada de alumbrado eleva probabilidad de incidentes.'),
    (3,  2, 2, '2026-10-20 00:00:00', 54.00, 'Riesgo vial moderado en horas punta de salida.'),
    (4,  1, 1, '2026-10-29 00:00:00', 31.50, 'Incidente aislado de infraestructura mitigado.'),
    (5,  3, 3, '2026-10-18 00:00:00', 76.80, 'Hurtos frecuentes y riesgo peatonal en Av. La Marina.'),
    (5,  4, 4, '2026-11-08 00:00:00', 86.10, 'Reincidencia de arrebatos en paradero corredor rojo.'),
    (6,  3, 3, '2026-10-25 00:00:00', 71.20, 'Iluminacion deficiente asociada a incidente de acoso.'),
    (7,  2, 2, '2026-11-25 00:00:00', 58.40, 'Actividad sospechosa en franja de madrugada.'),
    (8,  3, 3, '2026-10-30 00:00:00', 81.00, 'Tramo descampado oscuro con asalto reportado.'),
    (8,  4, 4, '2026-11-29 00:00:00', 87.50, 'Nueva alerta por oscuridad eleva riesgo a nivel Critico.'),
    (9,  2, 2, '2026-11-15 00:00:00', 62.00, 'Semaforo inoperativo representa riesgo vial medio-alto.'),
    (10, 3, 3, '2026-11-30 00:00:00', 73.40, 'Robo de bicicleta y merodeo nocturno cerca de UNFV.'),
    (12, 2, 1, '2026-11-18 00:00:00', 52.00, 'Acceso norte requiere evaluacion de alumbrado publico.');
GO

-- 2.9 NOTIFICACION (IDs 1..15)
INSERT INTO dbo.NOTIFICACION (usu_codigo, rep_codigo, tno_codigo, not_titulo, not_mensaje, not_fecha_hora, not_leida) VALUES
    (1, 1,    1, 'Reporte #1 registrado',          'Tu reporte sobre falta de iluminacion fue recibido.',                      '2026-10-05 21:16:00', 1),
    (1, 1,    4, 'Reporte #1 cerrado',             'El alumbrado en Jr. Alonso de Molina fue restablecido.',                   '2026-10-07 15:20:00', 1),
    (2, 2,    2, 'Reporte #2 en atencion',         'Se coordino patrullaje con Serenazgo de Surco.',                           '2026-10-08 09:05:00', 1),
    (2, 2,    4, 'Reporte #2 cerrado',             'Se asigno unidad movil fija en paradero Primavera.',                       '2026-10-09 08:45:00', 1),
    (1, 4,    3, 'Accion en reporte #4',           'Se habilito escolta peatonal a las 22:00 en Alonso de Molina.',            '2026-10-13 21:50:00', 1),
    (3, 9,    2, 'Reporte #9 en atencion',         'Tu reporte de luminaria fue escalado a Luz del Sur.',                      '2026-11-12 10:05:00', 0),
    (1, 10,   2, 'Reporte #10 en revision',        'Seguridad esta revisando las camaras del puente peatonal.',                '2026-11-27 09:05:00', 0),
    (4, 11,   4, 'Reporte #11 cerrado',            'Serenazgo San Miguel asigno patrullaje en Av. La Marina.',                 '2026-10-08 01:25:00', 1),
    (5, 14,   4, 'Reporte #14 cerrado',            'Se implemento ronda peatonal nocturna en Calle Rafael Escardo.',           '2026-10-21 17:45:00', 1),
    (4, 15,   3, 'Accion en reporte #15',          'Se ejecuto operativo preventivo conjunto con PNP San Miguel.',             '2026-11-06 20:00:00', 0),
    (5, 16,   2, 'Reporte #16 en atencion',        'Se activo monitoreo preventivo de madrugada en Av. Brasil.',               '2026-11-25 09:35:00', 0),
    (6, 18,   4, 'Reporte #18 cerrado',            'Se acordo patrullaje conjunto con comisaria de Villa.',                    '2026-10-30 18:40:00', 1),
    (6, 19,   2, 'Reporte #19 en atencion',        'Se envio oficio a Municipalidad de Chorrillos por semaforo.',              '2026-11-13 09:10:00', 0),
    (7, 22,   2, 'Reporte #22 en atencion',        'La denuncia por robo de bicicleta fue derivada a la PNP.',                 '2026-11-03 11:10:00', 0),
    (1, NULL, 5, 'Alerta preventiva Monterrico',   'Se detecto nivel de riesgo Critico en Paradero Primavera de 20:00-22:00.', '2026-11-27 18:00:00', 0);
GO

PRINT N'=== Carga de datos iniciales de AlertaRuta completada correctamente ===';
GO
