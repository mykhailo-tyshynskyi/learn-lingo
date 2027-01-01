import { NavLink } from "react-router-dom";
import css from "./Header.module.css";
import Icon from "../Icon/Icon";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import Modal from "../Modal/Modal";
import LoginForm from "../LoginForm/LoginForm";
import RegistrationForm from "../RegistrationForm/RegistrationForm";
import { logoutUser } from "../../services/auth";

function Header() {
  const { user, isLoading } = useAuth();

  const [activeModal, setActiveModal] = useState<"login" | "register" | null>(
    null,
  );

  const closeModal = () => setActiveModal(null);

  console.log({ user, isLoading });
  return (
    <>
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
         {user && <NavLink
            to="/favorites"
            className={({ isActive }) => `${isActive ? css.active : undefined}`}
          >
            Favorites
          </NavLink>}
        </nav>

        <div className={css.auth}>
          {!user ? (
            <button
              type="button"
              className={css.logBTN}
              onClick={() => setActiveModal("login")}
            >
              <Icon id="icon-log-in" width={20} height={20} />
              Log in
            </button>
          ) : (
            <button type="button" className={css.logBTN} onClick={logoutUser}>
              Log out
              <Icon id="icon-log-in" width={20} height={20} />
            </button>
          )}

    
      {!user && (
        <button
          type="button"
          className={css.regBTN}
          onClick={() => setActiveModal("register")}
        >
          Registration
        </button>
      )}
        </div>
      </header>
      {activeModal && (
        <Modal onClose={closeModal}>
          {activeModal === "login" ? (
            <LoginForm onClose={closeModal} />
          ) : (
            <RegistrationForm onClose={closeModal} />
          )}
        </Modal>
      )}{" "}
    </>
  );
}
export default Header;
