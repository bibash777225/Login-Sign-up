import Navbar from "@/components/Navbar";
import Dashboard from "@/pages/partials/Dashboard";
import { ErrorPage } from "@/pages/partials/error";
import Login from "@/pages/partials/Login";
import Register from "@/pages/partials/Register";
import ProtectedRoutes from "@/routes/ProtectedRoute";

import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/error",
    errorElement: <ErrorPage />,
  },

  // Protected Routes
  {
    element: <ProtectedRoutes children={undefined} />, // wrapper
    children: [
      { path: "/home", element: <Navbar /> },
      { path: "/dashboard", element: <Dashboard /> },
    ],
  },
]);
