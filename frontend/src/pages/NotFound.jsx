import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <span className={styles.code}>404</span>
        <h1>Page not found</h1>
        <p>
          The page you are looking for doesn't exist or may have been moved.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>
            Back to Home
          </Link>
          <Link to="/find-work" className={styles.secondaryBtn}>
            Find Projects
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
