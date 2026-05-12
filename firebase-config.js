import { initializeApp } from "firebase/app";
import { initializeAuth } from 'firebase/auth';
import * as firebaseAuth from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_m_VwvsFg40dMMLqkp3DmZmKjthvYoOQ",
  authDomain: "streetstore-2ba4b.firebaseapp.com",
  projectId: "streetstore-2ba4b",
  storageBucket: "streetstore-2ba4b.appspot.com",
  messagingSenderId: "536143571531",
  appId: "1:536143571531:web:2c671906df904a30a73bce"
};

const app = initializeApp(firebaseConfig);

// Get the AsyncStorage persistence function
const reactNativePersistence = firebaseAuth.getReactNativePersistence;

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: reactNativePersistence(AsyncStorage),
});

export default app;
