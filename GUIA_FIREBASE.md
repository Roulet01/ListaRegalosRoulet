# Guía de configuración (Raúl)

Tu proyecto de Firebase puede estar vacío. **No tienes que crear colecciones ni documentos a mano**: la web los crea sola.

## 1. Crear la base de datos

1. Entra en https://console.firebase.google.com y abre tu proyecto.
2. En el menú lateral: **Databases & Storage > Firestore** (en consolas anteriores: **Build > Firestore Database**).
3. Pulsa **Crear base de datos**. Si pregunta la edición, elige **Standard**. Deja el ID `(default)`.
4. Ubicación: una de Europa, por ejemplo `eur3`. No se puede cambiar después.
5. Elige **modo de producción**.

Si ya la tienes creada, pasa al paso 2.

## 2. Publicar las reglas

En Firestore, pestaña **Reglas**: borra lo que haya, pega esto y pulsa **Publicar**.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Reglas para la colección de REGALOS
    match /gifts/{giftId} {
      allow read: if true;
      allow create, update, delete: if true;
    }

    // Reglas para la CARTA personal y CONFIGURACIÓN
    match /config/{configId} {
      allow read: if true;
      allow write: if true;
    }

    // Reglas para USUARIOS ESPECIALES (claves de invitados)
    match /special_users/{userId} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

**Importante:** estas reglas son abiertas. Cualquiera que tenga la configuración de la web (que es pública) puede leer, cambiar o borrar los datos, incluidas las contraseñas. La contraseña solo oculta botones en la web. No reutilices ninguna contraseña tuya ni guardes datos privados.

## 3. Registrar la app web

1. Engranaje > **Configuración del proyecto** > **Tus apps** > icono **`</>` (Web)**.
2. Nombre: `Lista Regalos`. No hace falta Firebase Hosting.
3. Copia el bloque `firebaseConfig`.

## 4. Pegar la configuración

En `src/config/firebase.ts`, sustituye los valores de `firebaseConfig` por los tuyos (solo ese bloque). Si copias también `measurementId`, no pasa nada.

Mientras estén los valores de ejemplo, la web funciona en modo local y no sincroniza nada.

## 5. Publicar en GitHub Pages

1. Crea un repositorio (público, si usas la cuenta gratuita) y sube **el contenido** de esta carpeta, de modo que `package.json` quede en la raíz.
2. Comprueba que se ha subido `.github/workflows/deploy.yml`.
3. **Settings > Pages > Source: GitHub Actions**.
4. En la pestaña **Actions**, ejecuta *Desplegar en GitHub Pages* (**Run workflow**) o haz cualquier commit en `main`.

La web quedará en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

## 6. Primer acceso (hazlo nada más publicar)

1. Abre la web y pulsa **Acceso con Clave**.
2. Nombre `Raul` (con o sin tilde), contraseña `admin1234`.
3. En el panel de Admin, **cambia la contraseña**.
4. Edita la carta y añade tus regalos (las fotos van como enlace a una imagen).
5. En la pestaña de usuarios con clave puedes crear invitados especiales y asignarles regalos que solo ellos verán.

## Qué se guarda en Firestore

| Ruta | Contenido | Cuándo se crea |
|---|---|---|
| `config/letter` | La carta de bienvenida | Al abrir la web |
| `config/auth` | Contraseña de administrador | Al abrir la web |
| `gifts/{id}` | Regalos | Al añadir el primero |
| `special_users/{id}` | Invitados con clave | Al crear el primero |

No hace falta activar Authentication ni Storage. Con el plan gratuito (Spark) no se pide tarjeta.
