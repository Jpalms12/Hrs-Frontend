import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import Reports from "./pages/Reports";
import Recruitment from "./pages/Recruitment";
import Login from "./pages/Login";
import { getStoredUser } from "./data/auth";

function App() {
  const [user, setUser] = useState(getStoredUser());
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) {
      setUser(stored);
    }
  }, []);

  const handleLogin = (nextUser) => {
    setUser(nextUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("hr-current-user");
    localStorage.removeItem("hr-token");
    localStorage.removeItem("hr-auth");
    setUser(null);
  };

  const handleUserUpdate = (updatedUser) => {
    localStorage.setItem("hr-current-user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`flex min-h-screen ${isDarkMode ? "bg-slate-950 text-slate-100" : "bg-gray-100"}`}>
      <Sidebar user={user} />

      <div className="flex-1 flex flex-col">
        <Header
          user={user}
          onLogout={handleLogout}
          onUserUpdate={handleUserUpdate}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((darkMode) => !darkMode)}
        />

        <main className="p-6">
          <Routes>
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route
              path="/"
              element={
                <ProtectedRoute user={user}>
                  <Dashboard user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employees"
              element={
                <ProtectedRoute user={user}>
                  <Employees user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/attendance"
              element={
                <ProtectedRoute user={user}>
                  <Attendance user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/leave"
              element={
                <ProtectedRoute user={user}>
                  <Leave user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payroll"
              element={
                <ProtectedRoute user={user}>
                  <Payroll user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute user={user}>
                  <Reports user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruitment"
              element={
                <ProtectedRoute user={user}>
                  <Recruitment user={user} />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;