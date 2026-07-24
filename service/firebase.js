// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDRxDe2BIKCeDUktvYjCo6NWhAOqiCyTqc",
  authDomain: "diario-estudo.firebaseapp.com",
  projectId: "diario-estudo",
  storageBucket: "diario-estudo.firebasestorage.app",
  messagingSenderId: "48361374175",
  appId: "1:48361374175:web:e789ae0c18e0e863b0046a",
  measurementId: "G-H9R39FVM14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
