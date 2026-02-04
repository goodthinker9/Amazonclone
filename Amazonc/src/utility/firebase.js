import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBR1iumt0czLLEfTCpUcL4pl2AF90QIPks",
  authDomain: "clone-e9242.firebaseapp.com",
  projectId: "clone-e9242",
  storageBucket: "clone-e9242.appspot.com",
  messagingSenderId: "28242184009",
  appId: "1:28242184009:web:c43b82c8971d7c02fd3c98"
};

firebase.initializeApp(firebaseConfig);

export const auth = firebase.auth();
export const db = firebase.firestore();
