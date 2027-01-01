import { useState } from "react";
import type { Teacher } from "../../types/teacher";
import css from "./TeacherCard.module.css";
import { BsBook } from "react-icons/bs";
import defaultAvatar from "../../assets/images/Avatar.webp"
import FavoriteButton from "../FavoriteButton/FavoriteButton";
interface TeacherCardProps {
  teacher: Teacher;
}

export default function TeacherCard({ teacher }: TeacherCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className={css.card}>
      <div className={css.content}>
        <div className={css.wraperCircle}>
          <img
            className={css.avatar}
            src={teacher.avatar_url}
            alt={`${teacher.name} ${teacher.surname}`}
          />
        </div>
        <div className={css.info}>
          <div className={css.topLine}>
            <ul className={css.topList}>
            <li><BsBook className={css.bookIcon}/>Lessons online</li>
            <li>Lessons done: {teacher.lessons_done}</li>
            <li>⭐ Rating: {teacher.rating}</li>
            <li>Price / 1 hour:&nbsp;<span className={css.accent}>{teacher.price_per_hour}$</span></li>
            </ul>
            <FavoriteButton  teacherId={teacher.id}/>
          </div>

          <p className={css.subTitle}>Languages</p>
          <h2 className={css.name}>
            {teacher.name} {teacher.surname}
          </h2>

          <p>
            <span className={css.subTitle}>Speaks:{" "}</span>
            {teacher.languages.map((language, index) => (
              <span key={language} className={css.underline}>
                {index > 0 && ", "}
                {language}
              </span>
            ))}
          </p>

          <p><span className={css.subTitle}>Lesson Info: </span>{teacher.lesson_info}</p>

          <p><span className={css.subTitle}>Conditions: </span>{teacher.conditions.join(" ")}</p>

          {!isExpanded && (
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className={css.readMore}
            >
              Read more
            </button>
          )}

          {isExpanded && (
            <div className={css.expandedContent}>
              <p className={css.experience}>{teacher.experience}</p>

              <div className={css.reviews}>
                {teacher.reviews.map((review, index) => (
                  <div className={css.review} key={index}>
                    <div className={css.wraper}>
<img className={css.avatar}
  src={review.reviewer_avatar || defaultAvatar}
  alt={review.reviewer_name}
/>   <div>
                    <p className={css.subTitle}>{review.reviewer_name}</p>
                 
                    <p>⭐ {review.reviewer_rating.toFixed(1)}</p>   </div></div>
                    <p>{review.comment}</p>
                    
                  </div>
                ))}
              </div>
            </div>
          )}

          <ul className={css.levels}>
            {teacher.levels.map((level) => (
              <li key={level}>#{level}</li>
            ))}
          </ul>

          {isExpanded && (
            <button type="button" className={css.bookButton} disabled>
              Book trial lesson
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
