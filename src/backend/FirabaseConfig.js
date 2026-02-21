// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC4CypmnkRF9d52xIqrRXEbyC02KiPeg94",
  authDomain: "innovators-hub-music-30d9a.firebaseapp.com",
  projectId: "innovators-hub-music-30d9a",
  storageBucket: "innovators-hub-music-30d9a.firebasestorage.app",
  messagingSenderId: "881558516508",
  appId: "1:881558516508:web:d9473852158f5189cfc0d9",
  measurementId: "G-JEWW2G7W6W"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)
// const analytics = getAnalytics(app);