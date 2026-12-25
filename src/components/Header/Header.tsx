import { NavLink } from "react-router-dom";
import css from "./Header.module.css";
import Icon from "../Icon/Icon";

function Header() {
  return (
    <header className={css.header}>
      <NavLink to="/" className={css.logo}>
        <Icon id="icon-ukraine" width={28} height={28} />
        LearnLingo
      </NavLink>

      <nav className={css.nav}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/teachers">Teachers</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
      </nav>

      <div className={css.auth}>
        <button type="button">Log in</button>
        <button type="button">Registration</button>
      </div>
    </header>
  );
}
export default Header;
