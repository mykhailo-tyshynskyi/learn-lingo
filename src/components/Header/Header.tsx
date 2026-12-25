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
        <NavLink
          to="/"
          className={({ isActive }) => `${isActive ? css.active : undefined}`}
        >
          Home
        </NavLink>
        <NavLink
          to="/teachers"
          className={({ isActive }) => `${isActive ? css.active : undefined}`}
        >
          Teachers
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) => `${isActive ? css.active : undefined}`}
        >
          Favorites
        </NavLink>
      </nav>

      <div className={css.auth}>
        <button type="button" className={css.logBTN}>
          <Icon id="icon-log-in" width={20} height={20} />
          Log in
        </button>
        <button type="button" className={css.regBTN}>
          Registration
        </button>
      </div>
    </header>
  );
}
export default Header;
