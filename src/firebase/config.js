// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHfaFX7ZPycTkPKl4_zWfuGzQA74f0ZTI",
  authDomain: "esentai-employees.firebaseapp.com",
  projectId: "esentai-employees",
  storageBucket: "esentai-employees.firebasestorage.app",
  messagingSenderId: "296024834336",
  appId: "1:296024834336:web:2c649235cf7ff333a8d745"
};

if (!firebaseConfig.apiKey) {
  console.error("Firebase config error: Missing API Key");
  console.log("Current env:", import.meta.env);
}

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Экспорт сервисов
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Экспорт для отладки
if (import.meta.env.DEV) {
  console.log("Firebase initialized with config:", {
    projectId: firebaseConfig.projectId,
    authDomain: firebaseConfig.authDomain
  });
}

export default app;