import { useEffect, useState } from "react";
import { getTeachers } from "../../services/teachers";
import type { Teacher } from "../../types/teacher";
import TeacherCard from "../../components/TeacherCard/TeacherCard";
import css from "./FavoritesPage.module.css";
import { useFavorites } from "../../context/FavoritesContext";

export default function FavoritesPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { favoriteIds, isFavoritesLoading } = useFavorites();
  const hasFavorites = favoriteIds.length > 0;

useEffect(() => {
  if (isFavoritesLoading || !hasFavorites) return;

  let isActive = true;

  const fetchTeachers = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getTeachers();

      if (isActive) {
        setTeachers(data);
      }
    } catch {
      if (isActive) {
        setError("Failed to load teachers");
      }
    } finally {
      if (isActive) {
        setIsLoading(false);
      }
    }
  };

  fetchTeachers();

  return () => {
    isActive = false;
  };
}, [isFavoritesLoading, hasFavorites]);

  const favoriteTeachers = teachers.filter((teacher) =>
    favoriteIds.includes(teacher.id),
  );

  const visibleTeachers = favoriteTeachers.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

if (isFavoritesLoading) return <p>Loading favorites...</p>;

if (favoriteIds.length > 0 && isLoading) {
  return <p>Loading teachers...</p>;
}

if (error) return <p>{error}</p>;

  return (
    <section className={css.wraper}>
      {favoriteTeachers.length === 0 ? (
        <p className={css.nodata}>
          You haven't added any teachers to your favorites yet.
        </p>
      ) : (
        <>
          <div className={css.list}>
            {visibleTeachers.map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </div>

          {visibleCount < favoriteTeachers.length && (
            <button type="button" onClick={handleLoadMore}>
              Load more
            </button>
          )}
        </>
      )}
    </section>
  );
}
