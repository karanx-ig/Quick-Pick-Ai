// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCf70QnY-_nvDneQ0VY0PNzIqZut58izU8",
  authDomain: "smart-buy-ai.firebaseapp.com",
  projectId: "smart-buy-ai",
  storageBucket: "smart-buy-ai.firebasestorage.app",
  messagingSenderId: "274643976648",
  appId: "1:274643976648:web:de596194c8f604aab480fd",
  measurementId: "G-HM056GY3GD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Analytics (only in browser)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;