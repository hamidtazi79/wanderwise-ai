import { createPrivateKey } from 'node:crypto';

import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

/**
 * Rebuilds the private key in the standard layout. Keys pasted into Vercel
 * often gain quote marks, spaces, or lost line breaks, which Firebase rejects.
 */
function cleanPrivateKey(value: string) {
  const match = value.match(
    /-----BEGIN ((?:RSA )?PRIVATE KEY)-----([\s\S]+?)-----END \1-----/
  );

  const body = match?.[2]
    .replace(/\\+[nr]/g, '')
    .replace(/[^A-Za-z0-9+/=]/g, '')
    .match(/.{1,64}/g)
    ?.join('\n');

  const key = `-----BEGIN ${match?.[1]}-----\n${body}\n-----END ${match?.[1]}-----\n`;

  try {
    createPrivateKey(key);
  } catch {
    throw new Error(
      'FIREBASE_PRIVATE_KEY in Vercel is incomplete or damaged. Create a new key in Firebase > Project settings > Service accounts, and copy the whole private_key value.'
    );
  }

  return key;
}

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
      privateKey: cleanPrivateKey(privateKey),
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
