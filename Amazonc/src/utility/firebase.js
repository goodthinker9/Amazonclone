// Import the functions you need from the SDKs you need
import firebase from "firebase/compat/app";
import {getAuth} from "firebase/auth";
import "firebase/compat/firestore";
import "firebase/compat/auth";

// this code initializes your firebase app with your app's
//specific to one project only
const firebaseConfig = {
  apiKey: "AIzaSyBR1iumt0czLLEfTCpUcL4pl2AF90QIPks",
  authDomain: "clone-e9242.firebaseapp.com",
  projectId: "clone-e9242",
  storageBucket: "clone-e9242.firebasestorage.app",
  messagingSenderId: "28242184009",
  appId: "1:28242184009:web:c43b82c8971d7c02fd3c98"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db=app.firestore();