import { createBrowserRouter } from "react-router-dom";
import Login from "../Pages/Auth/Login";
import Signup from "../Pages/Auth/SignUp";
import DashboardLayout from "../Pages/Layout/Dashboard";
import ProfileView from "../Pages/Home/ProfileView";
import NotFound from "../Pages/404/Notfound";
import ListPage from "../Pages/Home/ListPage";

export const AppRoutes = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      {
        path: "",
        Component: ListPage,
      },
      {
        path: "shared",
        Component: ListPage,
      },
      {
        path: "starred",
        Component: ListPage,
      },
      {
        path: "recent",
        Component: ListPage,
      },
      {
        path: "/profile",
        Component: ProfileView,
      },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
