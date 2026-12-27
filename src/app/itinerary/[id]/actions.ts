'use server';

import { randomBytes } from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';

import { getAdminDb, verifyUser } from '@/lib/firebase-admin';

type ShareResult = { ok: true; shareId: string } | { ok: false };

/** Finds a saved trip that belongs to the signed-in user, and to nobody else. */
async function getOwnTrip(idToken: string, itineraryId: string) {
  const { uid } = await verifyUser(idToken);
  const ref = getAdminDb()
    .collection('users')
    .doc(uid)
    .collection('itineraries')
    .doc(itineraryId);
  const data = (await ref.get()).data();

  if (!data) {
    throw new Error('Trip not found.');
  }

  return { uid, ref, data };
}

/** Finds the trip's current link, checking that it really points to this trip. */
async function getCurrentLink(uid: string, itineraryId: string, shareId: unknown) {
  if (typeof shareId !== 'string' || !/^[A-Za-z0-9_-]{16}$/.test(shareId)) {
    return null;
  }

  const ref = getAdminDb().collection('sharedTrips').doc(shareId);
  const link = (await ref.get()).data();

  return link?.ownerId === uid && link?.itineraryId === itineraryId ? ref : null;
}

/** Makes a public link for one trip, or returns the link it already has. */
export async function startSharing(
  idToken: string,
  itineraryId: string
): Promise<ShareResult> {
  try {
    const { uid, ref, data } = await getOwnTrip(idToken, itineraryId);
    const current = await getCurrentLink(uid, itineraryId, data.shareId);

    if (current) {
      return { ok: true, shareId: current.id };
    }

    // Long and random, so a link cannot be guessed.
    const shareId = randomBytes(12).toString('base64url');

    await getAdminDb().collection('sharedTrips').doc(shareId).set({
      ownerId: uid,
      itineraryId,
      createdAt: new Date().toISOString(),
    });
    await ref.update({ shareId });

    return { ok: true, shareId };
  } catch (error) {
    console.error('[share] Could not start sharing:', error);
    return { ok: false };
  }
}

/** Turns the public link off. Sharing again later makes a new link. */
export async function stopSharing(
  idToken: string,
  itineraryId: string
): Promise<{ ok: boolean }> {
  try {
    const { uid, ref, data } = await getOwnTrip(idToken, itineraryId);
    const current = await getCurrentLink(uid, itineraryId, data.shareId);

    await current?.delete();
    await ref.update({ shareId: FieldValue.delete() });

    return { ok: true };
  } catch (error) {
    console.error('[share] Could not stop sharing:', error);
    return { ok: false };
  }
}
