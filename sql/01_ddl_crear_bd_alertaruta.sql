/* ----------------------------------------------------------------------------
   1. CREACION DE LA BASE DE DATOS
   ---------------------------------------------------------------------------- */
DROP DATABASE IF EXISTS [AlertaRuta];
GO

CREATE DATABASE [AlertaRuta];
GO

USE [AlertaRuta];
GO

/* ----------------------------------------------------------------------------
   2. LIMPIEZA CONTROLADA (Permite re-ejecucion limpia en entorno de desarrollo)
   ---------------------------------------------------------------------------- */
DROP TABLE IF EXISTS dbo.NOTIFICACION;
DROP TABLE IF EXISTS dbo.EVALUACION_RIESGO;
DROP TABLE IF EXISTS dbo.ACCION_REALIZADA;
DROP TABLE IF EXISTS dbo.SEGUIMIENTO;
DROP TABLE IF EXISTS dbo.EVIDENCIA;
DROP TABLE IF EXISTS dbo.REPORTE;
DROP TABLE IF EXISTS dbo.UBICACION;
DROP TABLE IF EXISTS dbo.USUARIO;
DROP TABLE IF EXISTS dbo.INSTITUCION;
DROP TABLE IF EXISTS dbo.TIPO_NOTIFICACION;
DROP TABLE IF EXISTS dbo.MODELO_IA;
DROP TABLE IF EXISTS dbo.NIVEL_RIESGO;
DROP TABLE IF EXISTS dbo.ENTIDAD_EXTERNA;
DROP TABLE IF EXISTS dbo.TIPO_ACCION;
DROP TABLE IF EXISTS dbo.ESTADO_REPORTE;
DROP TABLE IF EXISTS dbo.TIPO_EVIDENCIA;
DROP TABLE IF EXISTS dbo.TIPO_RIESGO;
DROP TABLE IF EXISTS dbo.ROL;
DROP TABLE IF EXISTS dbo.TIPO_INSTITUCION;
DROP TABLE IF EXISTS dbo.DISTRITO;
GO

/* ============================================================================
   3. TABLAS CATALOGO / MAESTRAS (11 TABLAS DEL ERD)
   ============================================================================ */

-- 3.1 DISTRITO
CREATE TABLE dbo.DISTRITO (
    dis_codigo INT          IDENTITY(1,1) NOT NULL,
    dis_nombre VARCHAR(60)  NOT NULL,
    dis_estado BIT          NOT NULL CONSTRAINT DF_DISTRITO_ESTADO DEFAULT (1),
    CONSTRAINT PK_DISTRITO        PRIMARY KEY CLUSTERED (dis_codigo),
    CONSTRAINT UQ_DISTRITO_NOMBRE UNIQUE (dis_nombre)
);
GO

-- 3.2 TIPO_INSTITUCION
CREATE TABLE dbo.TIPO_INSTITUCION (
    tin_codigo INT         IDENTITY(1,1) NOT NULL,
    tin_nombre VARCHAR(50) NOT NULL,
    tin_estado BIT         NOT NULL CONSTRAINT DF_TIPO_INSTITUCION_ESTADO DEFAULT (1),
    CONSTRAINT PK_TIPO_INSTITUCION        PRIMARY KEY CLUSTERED (tin_codigo),
    CONSTRAINT UQ_TIPO_INSTITUCION_NOMBRE UNIQUE (tin_nombre)
);
GO

-- 3.3 ROL
CREATE TABLE dbo.ROL (
    rol_codigo      INT          IDENTITY(1,1) NOT NULL,
    rol_nombre      VARCHAR(50)  NOT NULL,
    rol_descripcion VARCHAR(200) NULL,
    rol_estado      BIT          NOT NULL CONSTRAINT DF_ROL_ESTADO DEFAULT (1),
    CONSTRAINT PK_ROL        PRIMARY KEY CLUSTERED (rol_codigo),
    CONSTRAINT UQ_ROL_NOMBRE UNIQUE (rol_nombre)
);
GO

-- 3.4 TIPO_RIESGO
CREATE TABLE dbo.TIPO_RIESGO (
    tip_codigo      INT          IDENTITY(1,1) NOT NULL,
    tip_nombre      VARCHAR(80)  NOT NULL,
    tip_descripcion VARCHAR(200) NULL,
    tip_estado      BIT          NOT NULL CONSTRAINT DF_TIPO_RIESGO_ESTADO DEFAULT (1),
    CONSTRAINT PK_TIPO_RIESGO        PRIMARY KEY CLUSTERED (tip_codigo),
    CONSTRAINT UQ_TIPO_RIESGO_NOMBRE UNIQUE (tip_nombre)
);
GO

-- 3.5 TIPO_EVIDENCIA
CREATE TABLE dbo.TIPO_EVIDENCIA (
    tev_codigo INT         IDENTITY(1,1) NOT NULL,
    tev_nombre VARCHAR(50) NOT NULL,
    tev_estado BIT         NOT NULL CONSTRAINT DF_TIPO_EVIDENCIA_ESTADO DEFAULT (1),
    CONSTRAINT PK_TIPO_EVIDENCIA        PRIMARY KEY CLUSTERED (tev_codigo),
    CONSTRAINT UQ_TIPO_EVIDENCIA_NOMBRE UNIQUE (tev_nombre)
);
GO

-- 3.6 ESTADO_REPORTE
CREATE TABLE dbo.ESTADO_REPORTE (
    est_codigo      INT          IDENTITY(1,1) NOT NULL,
    est_nombre      VARCHAR(50)  NOT NULL,
    est_descripcion VARCHAR(200) NULL,
    est_orden       INT          NOT NULL,
    est_activo      BIT          NOT NULL CONSTRAINT DF_ESTADO_REPORTE_ACTIVO DEFAULT (1),
    CONSTRAINT PK_ESTADO_REPORTE        PRIMARY KEY CLUSTERED (est_codigo),
    CONSTRAINT UQ_ESTADO_REPORTE_NOMBRE UNIQUE (est_nombre),
    CONSTRAINT UQ_ESTADO_REPORTE_ORDEN  UNIQUE (est_orden),
    CONSTRAINT CK_ESTADO_REPORTE_ORDEN  CHECK (est_orden > 0)
);
GO

-- 3.7 TIPO_ACCION
CREATE TABLE dbo.TIPO_ACCION (
    tac_codigo      INT          IDENTITY(1,1) NOT NULL,
    tac_nombre      VARCHAR(80)  NOT NULL,
    tac_descripcion VARCHAR(200) NULL,
    tac_estado      BIT          NOT NULL CONSTRAINT DF_TIPO_ACCION_ESTADO DEFAULT (1),
    CONSTRAINT PK_TIPO_ACCION        PRIMARY KEY CLUSTERED (tac_codigo),
    CONSTRAINT UQ_TIPO_ACCION_NOMBRE UNIQUE (tac_nombre)
);
GO

-- 3.8 ENTIDAD_EXTERNA
CREATE TABLE dbo.ENTIDAD_EXTERNA (
    ent_codigo INT          IDENTITY(1,1) NOT NULL,
    ent_nombre VARCHAR(100) NOT NULL,
    ent_tipo   VARCHAR(50)  NULL,
    ent_estado BIT          NOT NULL CONSTRAINT DF_ENTIDAD_EXTERNA_ESTADO DEFAULT (1),
    CONSTRAINT PK_ENTIDAD_EXTERNA        PRIMARY KEY CLUSTERED (ent_codigo),
    CONSTRAINT UQ_ENTIDAD_EXTERNA_NOMBRE UNIQUE (ent_nombre)
);
GO

-- 3.9 NIVEL_RIESGO
CREATE TABLE dbo.NIVEL_RIESGO (
    niv_codigo      INT          IDENTITY(1,1) NOT NULL,
    niv_nombre      VARCHAR(30)  NOT NULL,
    niv_descripcion VARCHAR(200) NULL,
    niv_prioridad   INT          NOT NULL,
    niv_estado      BIT          NOT NULL CONSTRAINT DF_NIVEL_RIESGO_ESTADO DEFAULT (1),
    CONSTRAINT PK_NIVEL_RIESGO           PRIMARY KEY CLUSTERED (niv_codigo),
    CONSTRAINT UQ_NIVEL_RIESGO_NOMBRE    UNIQUE (niv_nombre),
    CONSTRAINT UQ_NIVEL_RIESGO_PRIORIDAD UNIQUE (niv_prioridad),
    CONSTRAINT CK_NIVEL_RIESGO_PRIORIDAD CHECK (niv_prioridad > 0)
);
GO

-- 3.10 MODELO_IA
CREATE TABLE dbo.MODELO_IA (
    mia_codigo      INT          IDENTITY(1,1) NOT NULL,
    mia_nombre      VARCHAR(100) NOT NULL,
    mia_version     VARCHAR(20)  NOT NULL,
    mia_descripcion VARCHAR(200) NULL,
    mia_estado      BIT          NOT NULL CONSTRAINT DF_MODELO_IA_ESTADO DEFAULT (1),
    CONSTRAINT PK_MODELO_IA                PRIMARY KEY CLUSTERED (mia_codigo),
    CONSTRAINT UQ_MODELO_IA_NOMBRE_VERSION UNIQUE (mia_nombre, mia_version)
);
GO

-- 3.11 TIPO_NOTIFICACION
CREATE TABLE dbo.TIPO_NOTIFICACION (
    tno_codigo      INT          IDENTITY(1,1) NOT NULL,
    tno_nombre      VARCHAR(50)  NOT NULL,
    tno_descripcion VARCHAR(200) NULL,
    tno_estado      BIT          NOT NULL CONSTRAINT DF_TIPO_NOTIFICACION_ESTADO DEFAULT (1),
    CONSTRAINT PK_TIPO_NOTIFICACION        PRIMARY KEY CLUSTERED (tno_codigo),
    CONSTRAINT UQ_TIPO_NOTIFICACION_NOMBRE UNIQUE (tno_nombre)
);
GO

/* ============================================================================
   4. TABLAS PRINCIPALES / TRANSACCIONALES (9 TABLAS DEL ERD)
   ============================================================================ */

-- 4.1 INSTITUCION
CREATE TABLE dbo.INSTITUCION (
    inst_codigo    INT          IDENTITY(1,1) NOT NULL,
    tin_codigo     INT          NOT NULL,
    dis_codigo     INT          NOT NULL,
    inst_nombre    VARCHAR(100) NOT NULL,
    inst_direccion VARCHAR(150) NOT NULL,
    inst_correo    VARCHAR(100) NULL,
    inst_telefono  VARCHAR(20)  NULL,
    inst_estado    BIT          NOT NULL CONSTRAINT DF_INSTITUCION_ESTADO DEFAULT (1),
    CONSTRAINT PK_INSTITUCION                 PRIMARY KEY CLUSTERED (inst_codigo),
    CONSTRAINT UQ_INSTITUCION_NOMBRE          UNIQUE (inst_nombre),
    CONSTRAINT FK_INSTITUCION_TIPO_INSTITUCION FOREIGN KEY (tin_codigo)
        REFERENCES dbo.TIPO_INSTITUCION (tin_codigo),
    CONSTRAINT FK_INSTITUCION_DISTRITO        FOREIGN KEY (dis_codigo)
        REFERENCES dbo.DISTRITO (dis_codigo)
);
GO

-- 4.2 USUARIO
CREATE TABLE dbo.USUARIO (
    usu_codigo         INT          IDENTITY(1,1) NOT NULL,
    inst_codigo        INT          NOT NULL,
    rol_codigo         INT          NOT NULL,
    usu_nombres        VARCHAR(100) NOT NULL,
    usu_apellidos      VARCHAR(100) NOT NULL,
    usu_correo         VARCHAR(120) NOT NULL,
    usu_telefono       VARCHAR(20)  NULL,
    usu_contrasena     VARCHAR(255) NOT NULL,
    usu_fecha_registro DATETIME     NOT NULL CONSTRAINT DF_USUARIO_FECHA_REGISTRO DEFAULT (GETDATE()),
    usu_estado         VARCHAR(20)  NOT NULL CONSTRAINT DF_USUARIO_ESTADO         DEFAULT ('Activo'),
    CONSTRAINT PK_USUARIO             PRIMARY KEY CLUSTERED (usu_codigo),
    CONSTRAINT UQ_USUARIO_CORREO      UNIQUE (usu_correo),
    CONSTRAINT CK_USUARIO_ESTADO      CHECK (usu_estado IN ('Activo', 'Inactivo', 'Bloqueado')),
    CONSTRAINT FK_USUARIO_INSTITUCION FOREIGN KEY (inst_codigo)
        REFERENCES dbo.INSTITUCION (inst_codigo),
    CONSTRAINT FK_USUARIO_ROL         FOREIGN KEY (rol_codigo)
        REFERENCES dbo.ROL (rol_codigo)
);
GO

-- 4.3 UBICACION
CREATE TABLE dbo.UBICACION (
    ubi_codigo     INT           IDENTITY(1,1) NOT NULL,
    inst_codigo    INT           NOT NULL,
    dis_codigo     INT           NOT NULL,
    ubi_direccion  VARCHAR(150)  NOT NULL,
    ubi_latitud    DECIMAL(9,6)  NOT NULL,
    ubi_longitud   DECIMAL(10,6) NOT NULL,
    ubi_referencia VARCHAR(200)  NULL,
    CONSTRAINT PK_UBICACION             PRIMARY KEY CLUSTERED (ubi_codigo),
    CONSTRAINT CK_UBICACION_LATITUD     CHECK (ubi_latitud  BETWEEN -90.000000  AND 90.000000),
    CONSTRAINT CK_UBICACION_LONGITUD    CHECK (ubi_longitud BETWEEN -180.000000 AND 180.000000),
    CONSTRAINT FK_UBICACION_INSTITUCION FOREIGN KEY (inst_codigo)
        REFERENCES dbo.INSTITUCION (inst_codigo),
    CONSTRAINT FK_UBICACION_DISTRITO    FOREIGN KEY (dis_codigo)
        REFERENCES dbo.DISTRITO (dis_codigo)
);
GO

-- 4.4 REPORTE
CREATE TABLE dbo.REPORTE (
    rep_codigo      INT          IDENTITY(1,1) NOT NULL,
    usu_codigo      INT          NOT NULL,
    tip_codigo      INT          NOT NULL,
    ubi_codigo      INT          NOT NULL,
    rep_descripcion VARCHAR(500) NOT NULL,
    rep_fecha_hora  DATETIME     NOT NULL CONSTRAINT DF_REPORTE_FECHA_HORA DEFAULT (GETDATE()),
    rep_activo      BIT          NOT NULL CONSTRAINT DF_REPORTE_ACTIVO     DEFAULT (1),
    CONSTRAINT PK_REPORTE             PRIMARY KEY CLUSTERED (rep_codigo),
    CONSTRAINT FK_REPORTE_USUARIO     FOREIGN KEY (usu_codigo)
        REFERENCES dbo.USUARIO (usu_codigo),
    CONSTRAINT FK_REPORTE_TIPO_RIESGO FOREIGN KEY (tip_codigo)
        REFERENCES dbo.TIPO_RIESGO (tip_codigo),
    CONSTRAINT FK_REPORTE_UBICACION   FOREIGN KEY (ubi_codigo)
        REFERENCES dbo.UBICACION (ubi_codigo)
);
GO

-- 4.5 EVIDENCIA
CREATE TABLE dbo.EVIDENCIA (
    evi_codigo      INT          IDENTITY(1,1) NOT NULL,
    rep_codigo      INT          NOT NULL,
    tev_codigo      INT          NOT NULL,
    evi_archivo     VARCHAR(255) NOT NULL,
    evi_descripcion VARCHAR(200) NULL,
    evi_fecha_hora  DATETIME     NOT NULL CONSTRAINT DF_EVIDENCIA_FECHA_HORA DEFAULT (GETDATE()),
    CONSTRAINT PK_EVIDENCIA                PRIMARY KEY CLUSTERED (evi_codigo),
    CONSTRAINT FK_EVIDENCIA_REPORTE        FOREIGN KEY (rep_codigo)
        REFERENCES dbo.REPORTE (rep_codigo),
    CONSTRAINT FK_EVIDENCIA_TIPO_EVIDENCIA FOREIGN KEY (tev_codigo)
        REFERENCES dbo.TIPO_EVIDENCIA (tev_codigo)
);
GO

-- 4.6 SEGUIMIENTO
CREATE TABLE dbo.SEGUIMIENTO (
    seg_codigo      INT          IDENTITY(1,1) NOT NULL,
    rep_codigo      INT          NOT NULL,
    usu_codigo      INT          NOT NULL,
    est_codigo      INT          NOT NULL,
    seg_fecha_hora  DATETIME     NOT NULL CONSTRAINT DF_SEGUIMIENTO_FECHA_HORA DEFAULT (GETDATE()),
    seg_observacion VARCHAR(500) NULL,
    CONSTRAINT PK_SEGUIMIENTO                PRIMARY KEY CLUSTERED (seg_codigo),
    CONSTRAINT FK_SEGUIMIENTO_REPORTE        FOREIGN KEY (rep_codigo)
        REFERENCES dbo.REPORTE (rep_codigo),
    CONSTRAINT FK_SEGUIMIENTO_USUARIO        FOREIGN KEY (usu_codigo)
        REFERENCES dbo.USUARIO (usu_codigo),
    CONSTRAINT FK_SEGUIMIENTO_ESTADO_REPORTE FOREIGN KEY (est_codigo)
        REFERENCES dbo.ESTADO_REPORTE (est_codigo)
);
GO

-- 4.7 ACCION_REALIZADA
CREATE TABLE dbo.ACCION_REALIZADA (
    acc_codigo      INT          IDENTITY(1,1) NOT NULL,
    rep_codigo      INT          NOT NULL,
    usu_codigo      INT          NOT NULL,
    tac_codigo      INT          NOT NULL,
    ent_codigo      INT          NULL,
    acc_descripcion VARCHAR(500) NOT NULL,
    acc_fecha_hora  DATETIME     NOT NULL CONSTRAINT DF_ACCION_REALIZADA_FECHA_HORA DEFAULT (GETDATE()),
    acc_resultado   VARCHAR(300) NULL,
    CONSTRAINT PK_ACCION_REALIZADA                 PRIMARY KEY CLUSTERED (acc_codigo),
    CONSTRAINT FK_ACCION_REALIZADA_REPORTE         FOREIGN KEY (rep_codigo)
        REFERENCES dbo.REPORTE (rep_codigo),
    CONSTRAINT FK_ACCION_REALIZADA_USUARIO         FOREIGN KEY (usu_codigo)
        REFERENCES dbo.USUARIO (usu_codigo),
    CONSTRAINT FK_ACCION_REALIZADA_TIPO_ACCION     FOREIGN KEY (tac_codigo)
        REFERENCES dbo.TIPO_ACCION (tac_codigo),
    CONSTRAINT FK_ACCION_REALIZADA_ENTIDAD_EXTERNA FOREIGN KEY (ent_codigo)
        REFERENCES dbo.ENTIDAD_EXTERNA (ent_codigo)
);
GO

-- 4.8 EVALUACION_RIESGO
CREATE TABLE dbo.EVALUACION_RIESGO (
    eva_codigo      INT          IDENTITY(1,1) NOT NULL,
    ubi_codigo      INT          NOT NULL,
    niv_codigo      INT          NOT NULL,
    mia_codigo      INT          NOT NULL,
    eva_fecha_hora  DATETIME     NOT NULL CONSTRAINT DF_EVALUACION_RIESGO_FECHA_HORA DEFAULT (GETDATE()),
    eva_puntaje     DECIMAL(5,2) NULL,
    eva_observacion VARCHAR(300) NULL,
    CONSTRAINT PK_EVALUACION_RIESGO           PRIMARY KEY CLUSTERED (eva_codigo),
    CONSTRAINT CK_EVALUACION_RIESGO_PUNTAJE   CHECK (eva_puntaje IS NULL OR (eva_puntaje >= 0.00 AND eva_puntaje <= 100.00)),
    CONSTRAINT FK_EVALUACION_RIESGO_UBICACION FOREIGN KEY (ubi_codigo)
        REFERENCES dbo.UBICACION (ubi_codigo),
    CONSTRAINT FK_EVALUACION_RIESGO_NIVEL     FOREIGN KEY (niv_codigo)
        REFERENCES dbo.NIVEL_RIESGO (niv_codigo),
    CONSTRAINT FK_EVALUACION_RIESGO_MODELO_IA FOREIGN KEY (mia_codigo)
        REFERENCES dbo.MODELO_IA (mia_codigo)
);
GO

-- 4.9 NOTIFICACION
CREATE TABLE dbo.NOTIFICACION (
    not_codigo     INT          IDENTITY(1,1) NOT NULL,
    usu_codigo     INT          NOT NULL,
    rep_codigo     INT          NULL,
    tno_codigo     INT          NOT NULL,
    not_titulo     VARCHAR(100) NOT NULL,
    not_mensaje    VARCHAR(300) NOT NULL,
    not_fecha_hora DATETIME     NOT NULL CONSTRAINT DF_NOTIFICACION_FECHA_HORA DEFAULT (GETDATE()),
    not_leida      BIT          NOT NULL CONSTRAINT DF_NOTIFICACION_LEIDA      DEFAULT (0),
    CONSTRAINT PK_NOTIFICACION                   PRIMARY KEY CLUSTERED (not_codigo),
    CONSTRAINT FK_NOTIFICACION_USUARIO           FOREIGN KEY (usu_codigo)
        REFERENCES dbo.USUARIO (usu_codigo),
    CONSTRAINT FK_NOTIFICACION_REPORTE           FOREIGN KEY (rep_codigo)
        REFERENCES dbo.REPORTE (rep_codigo),
    CONSTRAINT FK_NOTIFICACION_TIPO_NOTIFICACION FOREIGN KEY (tno_codigo)
        REFERENCES dbo.TIPO_NOTIFICACION (tno_codigo)
);
GO

PRINT N'=== Base de datos AlertaRuta creada exitosamente (20 tablas exactas del ERD) ===';
GO
