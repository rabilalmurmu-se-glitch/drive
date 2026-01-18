import React from "react";
import { RouterProvider } from "react-router-dom";
import { AppRoutes } from "./Routes/App.route";

const App: React.FC = () => {
  return <RouterProvider router={AppRoutes} />;
};

export default App;
