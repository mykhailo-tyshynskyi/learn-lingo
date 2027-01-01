import { useState } from "react";
import css from "./FavoriteButton.module.css";
import Icon from "../Icon/Icon";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);
    const { user } = useAuth();

  const handleFavoriteClick = () => {
    if (!user) {
      toast.error("This feature is available only for authorized users.");
      return;
    }

    setIsFavorite((prev) => !prev);
  };

  return (
    <button
      type="button"
      className={css.button}
      onClick={handleFavoriteClick}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Icon id="fav-normal" width={26} height={26} className={isFavorite ? css.active : css.icon}/>
     </button>
  );
}