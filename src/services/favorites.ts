import {
  ref,
  get,
  set,
  remove,
} from "firebase/database";

import { database } from "./firebase/firebase";

export const getFavorites = async (userId: string): Promise<string[]> => {
  const favoritesRef = ref(database, `favorites/${userId}`);
  const snapshot = await get(favoritesRef);

  if (!snapshot.exists()) {
    return [];
  }

  return Object.keys(snapshot.val());
};

export const addFavorite = async (
  userId: string,
  teacherId: string
): Promise<void> => {
  const favoriteRef = ref(database, `favorites/${userId}/${teacherId}`);

  await set(favoriteRef, true);
};

export const removeFavorite = async (
  userId: string,
  teacherId: string
): Promise<void> => {
  const favoriteRef = ref(database, `favorites/${userId}/${teacherId}`);

  await remove(favoriteRef);
};