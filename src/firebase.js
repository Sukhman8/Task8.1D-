// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCnxnKO8WemmzXEy1n3X-VhCEWBboDIjhg",
  authDomain: "dev-deakin-app-8b085.firebaseapp.com",
  projectId: "dev-deakin-app-8b085",
  storageBucket: "dev-deakin-app-8b085.appspot.com", //  fixed domain
  messagingSenderId: "485335694207",
  appId: "1:485335694207:web:5155b83866b83fa967b84a",
  measurementId: "G-16D3KRQ2J5",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
