import React from "react";
import { Navigate } from "react-router-dom";

const Hoc: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isLoggedIn = Boolean(localStorage.getItem("loggedIn"));
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default Hoc;
