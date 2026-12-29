import css from "./Statistics.module.css";

const statistics = [
  {
    value: "32,000+",
    label: "Experienced tutors",
  },
  {
    value: "300,000+",
    label: "5-star tutor reviews",
  },
  {
    value: "120+",
    label: "Subjects taught",
  },
  {
    value: "200+",
    label: "Tutor nationalities",
  },
];

function Statistics() {
  return (
    <ul className={css.list}>
      {statistics.map(({ value, label }) => (
        <li className={css.item} key={label}>
          <span className={css.value}>{value}</span>
          <span className={css.label}>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export default Statistics;
