// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDscPnh1DvGSX0UvtNypAHDlW8rkaQ9sz8",
  authDomain: "zap-shift-a2c15.firebaseapp.com",
  projectId: "zap-shift-a2c15",
  storageBucket: "zap-shift-a2c15.firebasestorage.app",
  messagingSenderId: "405193219576",
  appId: "1:405193219576:web:eef93de6ba595fd84e8a0d"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);