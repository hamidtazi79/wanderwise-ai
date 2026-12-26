import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

/**
 * Server-only Firebase access. Writes made here bypass firestore.rules, so
 * always check who the user is with verifyUser() first.
 */
function ensureApp() {
  if (getApps().length) return;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Firebase Admin environment variables are missing.');
  }

  initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey: privateKey.replace(/\\n/g, '\n'),
    }),
  });
}

export function getAdminDb() {
  ensureApp();
  return getFirestore();
}

/** Confirms the signed-in user from their Firebase ID token. */
export async function verifyUser(idToken: string) {
  ensureApp();
  return getAuth().verifyIdToken(idToken);
}
