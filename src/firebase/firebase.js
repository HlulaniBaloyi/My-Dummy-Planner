import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBQXRC9m-0a-3pVzhe6AqtUyzHE6ryrRMc",
  authDomain: "mydummyplanner.firebaseapp.com",
  projectId: "mydummyplanner",
  storageBucket: "mydummyplanner.firebasestorage.app",
  messagingSenderId: "115171784284",
  appId: "1:115171784284:web:687383f5fc63c883ca5899",
  measurementId: "G-DY1F8NKBCC"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup, signOut };
