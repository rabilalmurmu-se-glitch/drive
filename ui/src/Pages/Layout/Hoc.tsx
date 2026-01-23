import React from "react";
import { Navigate } from "react-router-dom";
import { LocalStorage } from "../../utils/localStorage";

const Hoc: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isLoggedIn = Boolean(LocalStorage.getItem("loggedIn"));
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default Hoc;
