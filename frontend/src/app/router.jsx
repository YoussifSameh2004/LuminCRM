import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { routes } from "./routes";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map((route, index) => {
          if (route.protected) {
            return (
              <Route
                key={index}
                path={route.path}
                element={
                  <ProtectedRoute allowedRoles={route.roles}>
                    {route.element}
                  </ProtectedRoute>
                }
              />
            );
          }
          return (
            <Route key={index} path={route.path} element={route.element} />
          );
        })}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
