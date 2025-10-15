import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAghj3-CNa6EX8HNLZWzNtkTPUnO0gSP4Y",
  authDomain: "si-team-ooo-board.firebaseapp.com",
  projectId: "si-team-ooo-board",
  storageBucket: "si-team-ooo-board.firebasestorage.app",
  messagingSenderId: "559556082585",
  appId: "1:559556082585:web:934deb3ad9cf2c79527108"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { db };
