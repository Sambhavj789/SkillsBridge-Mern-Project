import { useUser } from "../context/UserContext";
import { Navigate, useLocation } from "react-router-dom";
import styles from "./ProtectedRoute.module.css";

function RoleBasedProtectedRoutes({ allowedRoles = [], children }) {
  const { user, loading } = useUser();
  const location = useLocation();

  if (loading) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname + location.search }}
        replace
      />
    );
  }

  const isAuthorised = allowedRoles.includes(user.role);
  if (isAuthorised) {
    return children;
  }

  // Logged in but role is not allowed for this page
  return <Navigate to="/" replace />;
}

export default RoleBasedProtectedRoutes;
// RBAC --> Role Based Access Control
