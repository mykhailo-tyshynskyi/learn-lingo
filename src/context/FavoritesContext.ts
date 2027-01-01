import { createContext, useContext } from "react";

interface FavoritesContextType {
  favoriteIds: string[];
  isFavoritesLoading: boolean;
  toggleFavorite: (teacherId: string) => Promise<void>;
}

export const FavoritesContext =
  createContext<FavoritesContextType | null>(null);

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }

  return context;
}