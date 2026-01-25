
import Dashboard from "@/pages/partials/Dashboard";
import { ErrorPage } from "@/pages/partials/error";
import Login from "@/pages/partials/Login";
import Register from "@/pages/partials/Register";
import ProtectedRoutes from "@/routes/ProtectedRoute";

import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  // Protected Routes
  {
    element: <ProtectedRoutes  />, // wrapper
    children: [
      
      { path: "/dashboard", element: <Dashboard /> },
    ],
  },
]);
