import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const env = import.meta.env;

const pick = (...keys) => {
  for (const k of keys) {
    const v = env[k];
    if (typeof v === 'string' && v.trim().length > 0) return v.trim();
  }
  return undefined;
};

const firebaseConfig = {
  apiKey: pick('VITE_FIREBASE_API_KEY', 'VITE_API_KEY', 'VITE_FIREBASE_KEY'),
  authDomain: pick('VITE_FIREBASE_AUTH_DOMAIN', 'VITE_AUTH_DOMAIN'),
  projectId: pick('VITE_FIREBASE_PROJECT_ID', 'VITE_PROJECT_ID'),
  storageBucket: pick('VITE_FIREBASE_STORAGE_BUCKET', 'VITE_STORAGE_BUCKET'),
  messagingSenderId: pick('VITE_FIREBASE_MESSAGING_SENDER_ID', 'VITE_MESSAGING_SENDER_ID'),
  appId: pick('VITE_FIREBASE_APP_ID', 'VITE_APP_ID'),
};

const requiredKeys = ['apiKey', 'authDomain', 'projectId', 'appId'];

export const isFirebaseConfigured = requiredKeys.every(
  (k) => typeof firebaseConfig[k] === 'string' && firebaseConfig[k].trim().length > 0
);

const app = isFirebaseConfigured ? (getApps()[0] ?? initializeApp(firebaseConfig)) : null;

export const db = app ? getFirestore(app) : null;

