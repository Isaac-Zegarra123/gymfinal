import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBxZGkZaJT-ojyZsNRa8GmbrS3QRM2D55I",
  authDomain: "gym-manager-9fa79.firebaseapp.com",
  projectId: "gym-manager-9fa79",
  storageBucket: "gym-manager-9fa79.firebasestorage.app",
  messagingSenderId: "506698694557",
  appId: "1:506698694557:web:31f0225e74e81201e43974"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app)

