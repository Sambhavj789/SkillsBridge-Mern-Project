import styles from "./Header.module.css";
import { useUser } from "../context/UserContext";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import UserAvatar from "./UserAvatar";

const Header = () => {
  const { user } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      {/* Logo */}
      <Link to="/" className={styles.logo} onClick={closeMenu}>
        <span className={styles.logoIcon}>S</span>
        <span className={styles.logoText}>SkillsBridge</span>
      </Link>

      {/* Navigation */}
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/find-work">Find Work</Link>
        <Link to="/find-talent">Find Talent</Link>
        <Link to="/how-it-works">How it Works</Link>
      </nav>

      {/* Auth Buttons */}
      <div className={styles.actions}>
        {user ? (
          <UserAvatar />
        ) : (
          <>
            <Link to="/login" className={styles.loginBtn}>
              Log In
            </Link>

            <Link to="/register" className={styles.signupBtn}>
              Sign Up
            </Link>
          </>
        )}

        <button
          type="button"
          className={styles.menuButton}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className={styles.mobileNav}>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/find-work" onClick={closeMenu}>
            Find Work
          </Link>
          <Link to="/find-talent" onClick={closeMenu}>
            Find Talent
          </Link>
          <Link to="/how-it-works" onClick={closeMenu}>
            How it Works
          </Link>

          {!user && (
            <div className={styles.mobileAuth}>
              <Link
                to="/login"
                className={styles.mobileLoginBtn}
                onClick={closeMenu}
              >
                Log In
              </Link>
              <Link
                to="/register"
                className={styles.mobileSignupBtn}
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
