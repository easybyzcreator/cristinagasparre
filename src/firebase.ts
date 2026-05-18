// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBFWGqLee7qqbhD8VuPifgb4ZtzxnWngmU",
  authDomain: "app-cristina-gasparre.firebaseapp.com",
  projectId: "app-cristina-gasparre",
  storageBucket: "app-cristina-gasparre.firebasestorage.app",
  messagingSenderId: "1076546994250",
  appId: "1:1076546994250:web:f6f120feb73319885a26b3",
  measurementId: "G-2KWV249T74"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
