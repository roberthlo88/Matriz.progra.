# Matriz de Flota

App web para ver qué conductores, auxiliares, tractos y carretas están libres, programar los servicios y llevar el historial diario. Los datos se guardan en Firebase y se ven en vivo desde cualquier equipo.

## Archivos
- `index.html`: la app.
- `firebase-config.js`: datos de tu proyecto de Firebase y los dos correos de acceso.
- `firestore.rules`: reglas de seguridad para pegar en Firebase.

## Puesta en marcha
1. En console.firebase.google.com crea un proyecto (puedes desactivar Google Analytics).
2. **Authentication** > Comenzar > Método de acceso > activa **Correo electrónico/contraseña**.
3. **Authentication** > Usuarios > Agregar usuario. Crea dos:
   - `supervisor.operaciones@australgroup.com.pe` con la clave que usará quien registra y programa.
   - `jefetransportes@australgroup.com.pe` con la clave para quien solo mira el dashboard.
4. **Firestore Database** > Crear base de datos > modo producción > región `southamerica-east1` (São Paulo) o la más cercana.
5. En Firestore > pestaña **Reglas**, borra lo que hay, pega el contenido de `firestore.rules` y publica.
6. **Configuración del proyecto** (rueda dentada) > Tus apps > icono `</>` (web) > registra la app y copia el bloque `firebaseConfig`. Pega esos valores en `firebase-config.js`.
7. En GitHub crea un repositorio, sube estos tres archivos y activa **Settings > Pages > Deploy from a branch > main / (root)**.
8. Abre `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`, entra con la clave del editor. Si las listas están vacías, aparece un recuadro para elegir `listas-iniciales.json` (un archivo con tus nombres y placas; no lo subas a GitHub).

## Cómo funciona el acceso
La app pide una sola clave. Si coincide con la del editor, puede modificar datos; si coincide con la del lector, solo ve. Para cambiar una clave: Firebase > Authentication > Usuarios > menú de la fila > Restablecer contraseña, o borra el usuario y créalo de nuevo.

## Estados de la programación
- **Sin asignar:** la fila existe pero la unidad sigue libre. Al elegir conductor, auxiliar o carreta pasa sola a Programado.
- **Programado / Trabajando:** la unidad, el conductor y el auxiliar de esa fila dejan de figurar como libres.
- **Mantenimiento y Parado:** la unidad no cuenta como disponible. Disponibilidad = (Total − Mantenimiento − Parado) / Total.
- Cada tracto que cargues en Disponibles tiene su fila en Programación. El botón × de esas filas las limpia, no las borra.
