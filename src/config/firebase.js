import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCm4vyD0yoveinvGmXR4rPT996lX6KQ34M",
  authDomain: "kra-tax-portal.firebaseapp.com",
  projectId: "kra-tax-portal",
  storageBucket: "kra-tax-portal.firebasestorage.app",
  messagingSenderId: "42207742206",
  appId: "1:42207742206:web:35afe3fa1dd9fc4246fdaf",
  measurementId: "G-S8JQGZB5EG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;