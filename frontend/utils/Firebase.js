import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "login-c172c.firebaseapp.com",
  projectId: "login-c172c",
  storageBucket: "login-c172c.firebasestorage.app",
  messagingSenderId: "852332347719",
  appId: "1:852332347719:web:29299f25ec2f8e77174c62",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
