import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const TenantRoute = ({ children }) => {

  const { user } = useAuth();

  if (user?.role !== "tenant") {
    return <Navigate to="/" />;
  }

  return children;
};

export default TenantRoute;