/*----*/

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_aVJvwUUkNXhRZ25svlYA4cWOzouDk3w",
  authDomain: "jerjawi1-tw.firebaseapp.com",
  databaseURL: "https://jerjawi1-tw-default-rtdb.firebaseio.com",
  projectId: "jerjawi1-tw",
  storageBucket: "jerjawi1-tw.firebasestorage.app",
  messagingSenderId: "1064071688774",
  appId: "1:1064071688774:web:e4278a2d31cdbdd6721047"
};
const app = initializeApp(firebaseConfig);

// 👇 هذا هو المهم
export const db = getDatabase(app);
export const auth = getAuth(app);
