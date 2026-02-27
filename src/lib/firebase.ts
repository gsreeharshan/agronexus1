import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAosJYQRICeKOcmPG2Z4p58eB_yo94qfi4",
  authDomain: "agronexus1.firebaseapp.com",
  databaseURL: "https://agronexus1-default-rtdb.firebaseio.com",
  projectId: "agronexus1",
  storageBucket: "agronexus1.firebasestorage.app",
  messagingSenderId: "284455034869",
  appId: "1:284455034869:web:458fe1f22a9483f37f4abc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

export default app;
