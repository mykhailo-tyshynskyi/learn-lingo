import { ref, get } from "firebase/database";
import { database } from "./firebase/firebase";
import type { Teacher } from "../types/teacher";


export const getTeachers = async (): Promise<Teacher[]> => {
  const teachersRef = ref(database, "teachers");
  const snapshot = await get(teachersRef);

  if (!snapshot.exists()) {
    return [];
  }

  const teachersData = snapshot.val() as Record<string, Omit<Teacher, "id">>;

  return Object.entries(teachersData).map(([id, teacher]) => ({
    id,
    ...teacher,
  }));
};

