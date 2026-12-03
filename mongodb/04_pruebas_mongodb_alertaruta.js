

db = db.getSiblingDB("AlertaRuta");

print("========================================================================");
print("INICIO DE SUITE DE PRUEBAS INTEGRALES - MONGODB ALERTERUTA");
print("========================================================================");

/* ----------------------------------------------------------------------------
   BLOQUE 1: CONTEO DE LAS 20 COLECCIONES Y VERIFICACION DE INDICES
   ---------------------------------------------------------------------------- */
const coleccionesEsperadas = [
  "distritos", "tipos_institucion", "roles", "tipos_riesgo", "tipos_evidencia",
  "estados_reporte", "tipos_accion", "entidades_externas", "niveles_riesgo",
  "modelos_ia", "tipos_notificacion", "instituciones", "usuarios", "ubicaciones",
  "reportes", "evidencias", "seguimientos", "acciones_realizadas",
  "evaluaciones_riesgo", "notificaciones"
];

let totalDocs = 0;
coleccionesEsperadas.forEach(function (col) {
  const cnt = db.getCollection(col).countDocuments();
  totalDocs += cnt;
  print("  [OK] " + col.padEnd(22, " ") + " -> " + cnt + " documentos");
});
print("Total colecciones: " + coleccionesEsperadas.length + " | Total documentos: " + totalDocs);

// Verificar indice geoespacial 2dsphere en ubicaciones
const idxUbi = db.ubicaciones.getIndexes().map(function (i) { return i.name; });
print("Indices en ubicaciones: " + JSON.stringify(idxUbi));

/* ----------------------------------------------------------------------------
   BLOQUE 2: PRUEBA POSITIVA DE CRUD + VALIDACION DE ESQUEMA (CON LIMPIEZA)
   ---------------------------------------------------------------------------- */
print("\n--- [BLOQUE 2] Prueba positiva de insercion valida y limpieza ---");
const testId = NumberInt(9999);
db.distritos.insertOne({
  _id: testId,
  dis_codigo: testId,
  dis_nombre: "Distrito Prueba Temporal",
  dis_estado: true
});
const encontrado = db.distritos.findOne({ _id: testId });
if (encontrado && encontrado.dis_nombre === "Distrito Prueba Temporal") {
  print("[PASS] Insercion valida aceptada por $jsonSchema.");
} else {
  print("[FAIL] No se encontro el documento de prueba.");
}
db.distritos.deleteOne({ _id: testId });
print("[PASS] Limpieza de documento temporal completada.");

/* ----------------------------------------------------------------------------
   BLOQUE 3: PRUEBAS NEGATIVAS DE JSON SCHEMA VALIDATION (RECHAZOS ESPERADOS)
   ---------------------------------------------------------------------------- */
print("\n--- [BLOQUE 3] Pruebas negativas de $jsonSchema (deben ser rechazadas) ---");

function probarRechazo(nombrePrueba, fnOperacion) {
  try {
    fnOperacion();
    print("[FAIL] " + nombrePrueba + " -> DEBIA fallar por $jsonSchema pero fue aceptada.");
  } catch (err) {
    print("[PASS] " + nombrePrueba + " -> Rechazada correctamente (" + err.message.substring(0, 90) + ")");
  }
}

// Prueba N1: Correo invalido en usuarios (viola pattern regex)
probarRechazo("N1: Correo invalido en usuarios", function () {
  db.usuarios.insertOne({
    _id: NumberInt(9001),
    usu_codigo: NumberInt(9001),
    inst_codigo: NumberInt(1),
    rol_codigo: NumberInt(1),
    usu_nombres: "Usuario",
    usu_apellidos: "Invalido",
    usu_correo: "correo-sin-arroba",
    usu_telefono: null,
    usu_contrasena: "SHA256$password_valida",
    usu_fecha_registro: ISODate("2026-12-01T10:00:00.000Z"),
    usu_estado: "Activo"
  });
});

// Prueba N2: Estado de usuario fuera del enum permitido
probarRechazo("N2: usu_estado fuera de enum en usuarios", function () {
  db.usuarios.insertOne({
    _id: NumberInt(9002),
    usu_codigo: NumberInt(9002),
    inst_codigo: NumberInt(1),
    rol_codigo: NumberInt(1),
    usu_nombres: "Usuario",
    usu_apellidos: "EstadoMalo",
    usu_correo: "malo@upc.edu.pe",
    usu_telefono: null,
    usu_contrasena: "SHA256$password_valida",
    usu_fecha_registro: ISODate("2026-12-01T10:00:00.000Z"),
    usu_estado: "Eliminado"
  });
});

// Prueba N3: Puntaje IA fuera de rango [0, 100] en evaluaciones_riesgo
probarRechazo("N3: eva_puntaje > 100 en evaluaciones_riesgo", function () {
  db.evaluaciones_riesgo.insertOne({
    _id: NumberInt(9003),
    eva_codigo: NumberInt(9003),
    ubi_codigo: NumberInt(1),
    niv_codigo: NumberInt(4),
    mia_codigo: NumberInt(3),
    eva_fecha_hora: ISODate("2026-12-01T10:00:00.000Z"),
    eva_puntaje: 145.5,
    eva_observacion: "Puntaje fuera de rango"
  });
});

// Prueba N4: Latitud fuera de rango [-90, 90] en ubicaciones
probarRechazo("N4: ubi_latitud fuera de rango en ubicaciones", function () {
  db.ubicaciones.insertOne({
    _id: NumberInt(9004),
    ubi_codigo: NumberInt(9004),
    inst_codigo: NumberInt(1),
    dis_codigo: NumberInt(1),
    ubi_direccion: "Direccion de coordenada imposible",
    ubi_latitud: -120.5,
    ubi_longitud: -77.0,
    ubi_referencia: null,
    geo: { type: "Point", coordinates: [-77.0, -120.5] }
  });
});

// Prueba N5: Version de modelo IA sin formato semantico (viola pattern)
probarRechazo("N5: mia_version invalida en modelos_ia", function () {
  db.modelos_ia.insertOne({
    _id: NumberInt(9005),
    mia_codigo: NumberInt(9005),
    mia_nombre: "Modelo Experimental",
    mia_version: "version-beta",
    mia_descripcion: "No cumple patron numerico",
    mia_estado: true
  });
});

// Prueba N6: Campo extra no permitido (viola additionalProperties: false)
probarRechazo("N6: Campo no autorizado en distritos", function () {
  db.distritos.insertOne({
    _id: NumberInt(9006),
    dis_codigo: NumberInt(9006),
    dis_nombre: "Distrito Extra",
    dis_estado: true,
    campo_inventado: "no permitido"
  });
});

print("========================================================================");
print("FIN DE SUITE DE PRUEBAS INTEGRALES - MONGODB ALERTERUTA");
print("========================================================================");
