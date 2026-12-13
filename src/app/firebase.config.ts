import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBh52K9uCueDeylXYA5Jnzxft2zL9xNIWs",
  authDomain: "hci-project-b7575.firebaseapp.com",
  projectId: "hci-project-b7575",
  storageBucket: "hci-project-b7575.firebasestorage.app",
  messagingSenderId: "888704717802",

  appId: "1:888704717802:web:00981f17aeda65628e5893",
  measurementId: "G-H25MFNYF88"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth=getAuth(app);
export const db=getFirestore(app);
