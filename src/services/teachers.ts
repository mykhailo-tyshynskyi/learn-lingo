import { ref, get } from "firebase/database";
import { database } from "./firebase/firebase";
import type { Teacher } from "../types/teacher";


export const getTeachers = async (): Promise<Teacher[]> => {
  const teachersRef = ref(database, "teachers");
  const snapshot = await get(teachersRef);

  if (!snapshot.exists()) {
    return [];
  }

  return Object.values(snapshot.val()) as Teacher[];
};

