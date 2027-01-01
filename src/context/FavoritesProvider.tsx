import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import toast from "react-hot-toast";

import { FavoritesContext } from "./FavoritesContext";
import { useAuth } from "./AuthContext";
import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/favorites";

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const { user } = useAuth();

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isFavoritesLoading, setIsFavoritesLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    const loadFavorites = async () => {
      if (!user) {
        setFavoriteIds([]);
        setIsFavoritesLoading(false);
        return;
      }

      setIsFavoritesLoading(true);

      try {
        const ids = await getFavorites(user.uid);

        if (!isCancelled) {
          setFavoriteIds(ids);
        }
      } catch {
        if (!isCancelled) {
          toast.error("Failed to load favorites.");
        }
      } finally {
        if (!isCancelled) {
          setIsFavoritesLoading(false);
        }
      }
    };

    loadFavorites();

    return () => {
      isCancelled = true;
    };
  }, [user]);

  const toggleFavorite = async (teacherId: string) => {
    if (!user) {
      toast.error("Please log in to add teachers to favorites.");
      return;
    }

    const isFavorite = favoriteIds.includes(teacherId);

    try {
      if (isFavorite) {
        await removeFavorite(user.uid, teacherId);

        setFavoriteIds((prev) =>
          prev.filter((id) => id !== teacherId)
        );
      } else {
        await addFavorite(user.uid, teacherId);

        setFavoriteIds((prev) => [...prev, teacherId]);
      }
    } catch {
      toast.error("Failed to update favorites. Please try again.");
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        isFavoritesLoading,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}