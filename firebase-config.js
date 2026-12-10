// Datos del proyecto de Firebase "matriz-de-progamacion".
// Estos valores no son secretos; la seguridad la dan las reglas de Firestore y las claves de acceso.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC4L6-2sbLlf7EAUtjpVRd3QB3Dj4490Uo",
  authDomain: "matriz-de-progamacion.firebaseapp.com",
  projectId: "matriz-de-progamacion",
  storageBucket: "matriz-de-progamacion.firebasestorage.app",
  messagingSenderId: "948140920910",
  appId: "1:948140920910:web:3eeaebe9b23d0f02d4b31f",
  measurementId: "G-S9BPV07MS4",

  // Usuarios de Authentication (la clave de cada uno es su clave de acceso a la app).
  // Si cambias estos correos, cámbialos también en firestore.rules.
  // Jefatura: ve y edita todas las regiones y tiene la pestaña Consolidado.
  jefaturaEmail: "jefetransportes@australgroup.com.pe",

  // Coordinadores: cada uno ve y edita solo su región.
  // operaciones: lista propia de tipos de operación de la región (si no la pones, usa la de Arequipa).
  // descansoSemanal: true limita a un día de descanso por persona y por semana (lunes a domingo).
  // Arequipa usa los datos de siempre; no se mueven.
  regiones: [
    { id: "arequipa", nombre: "Arequipa", editorEmail: "supervisor.operaciones@australgroup.com.pe" },
    { id: "cusco",    nombre: "Cusco",    editorEmail: "coordinador.cusco@australgroup.com.pe" },
    { id: "huancayo", nombre: "Huancayo", editorEmail: "coordinador.huancayo@zmc.com.pe", descansoSemanal: true,
      operaciones: [
        "Secos Local", "Secos Lejano", "Secos Provincia",
        "Congelado Lejano", "Congelado Provincia",
        "Refrigerados Local", "Refrigerados Lejano", "Refrigerados Provincia"
      ] },
    { id: "ica",      nombre: "Ica",      editorEmail: "coordinador.ica@zmc.com.pe" }
  ]
};
