import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore/lite";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDL9b5Am5VRkbC3LCBU1YFeawDCVqmscJ4",
  authDomain: "project-mahasiswa-dd9a4.firebaseapp.com",
  projectId: "project-mahasiswa-dd9a4",
  storageBucket: "project-mahasiswa-dd9a4.firebasestorage.app",
  messagingSenderId: "716925746120",
  appId: "1:716925746120:web:ef54ed8f93ab3d41d49efd",
  measurementId: "G-7NSYLT2JHG"
};

const app = initializeApp(firebaseConfig);
// Use React Native persistence so Firebase Auth avoids IndexedDB (not available on RN)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
