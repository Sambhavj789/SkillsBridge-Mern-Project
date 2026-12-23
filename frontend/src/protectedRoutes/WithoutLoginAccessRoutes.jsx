import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";
import styles from "./ProtectedRoute.module.css";

function WithoutLoginAccessRoutes({ children }) {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return children;
  }

  return <Navigate to="/" replace />;
}

export default WithoutLoginAccessRoutes;
