// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import {getAuth} from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1eN3TrEbpfUSM-NqOYz0c3SGOYueMeos",
  authDomain: "simple-firebase-project-e81a2.firebaseapp.com",
  projectId: "simple-firebase-project-e81a2",
  storageBucket: "simple-firebase-project-e81a2.firebasestorage.app",
  messagingSenderId: "703038463969",
  appId: "1:703038463969:web:9d0e7fa1999822be74fca0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app);