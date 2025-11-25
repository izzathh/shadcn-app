import { Routes, Route, Navigate } from "react-router";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import DashboardPage from "@/pages/dashboard";
import TestPage from "@/pages/test";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

function App() {
  const [loading, setLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    authClient.getSession().then((session) => {
      setIsAuthed(!!session.data);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  return (
    <Routes>
      <Route
        path="/signin"
        element={isAuthed ? <Navigate to="/dashboard" /> : <LoginPage />}
      />
      <Route
        path="/signup"
        element={isAuthed ? <Navigate to="/dashboard" /> : <SignupPage />}
      />
      <Route
        path="/dashboard"
        element={isAuthed ? <DashboardPage /> : <Navigate to="/signin" />}
      />
      <Route
        path="/testing"
        element={isAuthed ? <TestPage /> : <Navigate to="/signin" />}
      />
    </Routes>
  );
}

export default App