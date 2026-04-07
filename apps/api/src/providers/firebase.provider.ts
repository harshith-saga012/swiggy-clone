import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { env } from '../config/env.js';

function initializeFirebase() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  if (!env.firebaseProjectId || !env.firebaseClientEmail || !env.firebasePrivateKey) {
    return null;
  }

  return initializeApp({
    credential: cert({
      projectId: env.firebaseProjectId,
      clientEmail: env.firebaseClientEmail,
      privateKey: env.firebasePrivateKey.replace(/\\n/g, '\n')
    })
  });
}

export async function verifyFirebaseIdToken(idToken: string) {
  const app = initializeFirebase();

  if (!app) {
    throw new Error('Firebase credentials are not configured');
  }

  return getAuth(app).verifyIdToken(idToken);
}