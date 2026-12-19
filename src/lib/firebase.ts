import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Firebase's web configuration is public by design. Access to Firestore data is
 * controlled by firestore.rules; never put a service-account key in this file.
 */
const firebaseConfig = {
  apiKey: "AIzaSyC3gpi_xZvU5XIQCD4bLzKuNoSylHODH3Q",
  authDomain: "small-e3d69.firebaseapp.com",
  projectId: "small-e3d69",
  storageBucket: "small-e3d69.firebasestorage.app",
  messagingSenderId: "1082583800016",
  appId: "1:1082583800016:web:9219f43e4b14a13470e6d5",
};

let firebaseApp: FirebaseApp | undefined;
let firestore: Firestore | undefined;

export function getFirebaseFirestore(): Firestore {
  if (typeof window === "undefined") {
    throw new Error("Firebase Firestore can only be used in the browser.");
  }

  if (!firebaseApp) {
    firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }

  if (!firestore) {
    firestore = getFirestore(firebaseApp);
  }

  return firestore;
}
