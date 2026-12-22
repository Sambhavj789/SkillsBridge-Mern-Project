import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";
function RoleBasedProtectedRoutes({ allowedRoles = [], children }) {
  const { user, loading } = useUser();
  if (loading) {
    return <h1>Loading....</h1>;
  }
  const isAuthorised = allowedRoles.includes(user?.role);
  if (isAuthorised) {
    return children;
  }

  return <Navigate to="/login" />;
}

export default RoleBasedProtectedRoutes;
// RBAC --> Role Based Access Control
