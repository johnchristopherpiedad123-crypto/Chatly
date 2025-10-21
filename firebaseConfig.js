// firebaseConfig.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCEIMUI8-9Kt5CfjDB8PlqKb7Z01K1k6qE",
  authDomain: "chatly-95f71.firebaseapp.com",
  projectId: "chatly-95f71",
  storageBucket: "chatly-95f71.appspot.com",
  messagingSenderId: "952453577965",
  appId: "1:952453577965:web:ba9e79a80a56ea76cc60e4",
};


// ✅ Prevent duplicate app initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ✅ Export services
export const db = getFirestore(app);
export const auth = getAuth(app);
