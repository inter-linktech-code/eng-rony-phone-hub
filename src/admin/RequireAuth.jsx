import { Navigate } from "react-router-dom";

function RequireAuth({ children }) {
  const isAuth = localStorage.getItem("adminAuth");

  if (!isAuth) {
    return <Navigate to="/admin/login" />;
  }

  return children;
}

export default RequireAuth;