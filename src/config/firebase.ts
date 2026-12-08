import { initializeApp, getApps, getApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import type { Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';

// Pega aquí la configuración de tu proyecto de Firebase (ver GUIA_FIREBASE.md)
export const firebaseConfig = {
  apiKey: "AIzaSyCqLCSxTYRa5GBEjd59L3l52XFN-_7pcHs",
  authDomain: "listaderegalosroulet.firebaseapp.com",
  projectId: "listaderegalosroulet",
  storageBucket: "listaderegalosroulet.firebasestorage.app",
  messagingSenderId: "913648711430",
  appId: "1:913648711430:web:65610b986bf786ba865087"
};

// Check if credentials have been filled in
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey.length > 5 &&
  !firebaseConfig.apiKey.includes('TU_API_KEY')
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("🌲 [Firebase] Conexión establecida con éxito:", firebaseConfig.projectId);
  } catch (error) {
    console.warn("⚠️ [Firebase] Error inicializando Firebase SDK, usando modo local:", error);
  }
} else {
  console.info("ℹ️ [Firebase] No se detectaron credenciales en firebase.ts. Modo almacenamiento local/demo activo.");
}

export { app, auth, db };


