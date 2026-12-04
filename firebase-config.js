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

  // Los dos usuarios de Authentication (la clave de cada uno es la clave de acceso de la app).
  // Si cambias estos correos, cámbialos también en firestore.rules.
  editorEmail: "supervisor.operaciones@australgroup.com.pe",   // puede registrar y modificar
  viewerEmail: "jefetransportes@australgroup.com.pe"    // solo ve el dashboard
};
