import { ReactElement, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RequireAuth = ({ children }: { children: ReactElement }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem("user") || "{}");
    if (!auth.token) {
      navigate("/");
    }
  });

  return children;
};

export default RequireAuth;
