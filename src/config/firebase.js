import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDyg_6z1c1tlqRaEJjXpPyf6B9l0Y3BjFk",
  authDomain: "blog-app-project-345d4.firebaseapp.com",
  projectId: "blog-app-project-345d4",
  storageBucket: "blog-app-project-345d4.firebasestorage.app",
  messagingSenderId: "924876578624",
  appId: "1:924876578624:web:df7f8b3897d12cfd66e4a5",
  measurementId: "G-X5QCES7CF3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { auth };
