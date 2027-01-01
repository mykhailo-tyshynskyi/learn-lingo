import css from "./FavoriteButton.module.css";
import Icon from "../Icon/Icon";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { useFavorites } from "../../context/FavoritesContext";

interface FavoriteButtonProps {
  teacherId: string;
}

export default function FavoriteButton({ teacherId }: FavoriteButtonProps) {
  const { user } = useAuth();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const isFavorite = favoriteIds.includes(teacherId);

  const handleFavoriteClick = () => {
    if (!user) {
      toast.error("This feature is available only for authorized users.");
      return;
    }

    toggleFavorite(teacherId);
  };

  return (
    <button
      type="button"
      className={css.button}
      onClick={handleFavoriteClick}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Icon
        id="fav-normal"
        width={26}
        height={26}
        className={isFavorite ? css.active : css.icon}
      />
    </button>
  );
}
