import { useEffect, useState } from "react";
import { getTeachers } from "../../services/teachers";
import type { Teacher } from "../../types/teacher";
import TeacherCard from "../../components/TeacherCard/TeacherCard";
import css from "./TeachersPage.module.css"


export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await getTeachers();
        setTeachers(data);
      } catch {
        setError("Failed to load teachers");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  const visibleTeachers = teachers.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  if (isLoading) return <p>Loading teachers...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className={css.wraper}>
    <div className={css.list}>
  {visibleTeachers.map((teacher, index) => (
    <TeacherCard key={index} teacher={teacher} />
  ))}
</div>

      {visibleCount < teachers.length && (
        <button type="button" onClick={handleLoadMore}>
          Load more
        </button>
      )}
    </section>
  );
}