import styles from "./Header.module.css";
import { useUser } from "../context/UserContext";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import UserAvatar from "./UserAvatar";

const Header = () => {
  const { user } = useUser();
  // Menu is tied to the current path, so route changes close it automatically
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const headerRef = useRef(null);
  const location = useLocation();
  const isMenuOpen = openMenuPath === location.pathname;

  function closeMenu() {
    setOpenMenuPath(null);
  }

  function toggleMenu() {
    setOpenMenuPath(isMenuOpen ? null : location.pathname);
  }

  // Close mobile menu on outside click or Escape
  useEffect(() => {
    function handleOutsideClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenMenuPath(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenMenuPath(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className={styles.header} ref={headerRef}>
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
          onClick={toggleMenu}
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
