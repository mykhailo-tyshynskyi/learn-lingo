import css from "./Hero.module.css";
import { Link } from "react-router-dom";
import heroImage from "../../assets/images/hero.webp";
import heroImage2x from "../../assets/images/hero@2x.webp";

function Hero() {
  return (
    <section className={css.hero}>
      <div className={css.textBlock}>
        <h1>
          Unlock your potential with the best{" "}
          <span className={css.accent}>language</span> tutors
        </h1>
        <p>
          Embark on an Exciting Language Journey with Expert Language Tutors:
          Elevate your language proficiency to new heights by connecting with
          highly qualified and experienced tutors.
        </p>
        <Link to="/teachers" className={css.link}>
          Get started
        </Link>
      </div>
  
        <img
          src={heroImage}
          srcSet={`${heroImage} 1x, ${heroImage2x} 2x`}
          alt="Student learning online"
          className={css.heroIMG}
        />

    </section>
  );
}

export default Hero;
