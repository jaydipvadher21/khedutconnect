import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";

import ProtectedRoute from "./components/ProtectedRoute";
import UserLayout from "./components/UserLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import UserDashboard from "./pages/UserDashboard";
import CropAdvisory from "./pages/CropAdvisory";
import Experts from "./pages/Experts";
import Messages from "./pages/Messages";
import Chat from "./pages/Chat";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              element={
                <ProtectedRoute>
                  <UserLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/feed" element={<Feed />} />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/crop" element={<CropAdvisory />} />
              <Route path="/experts" element={<Experts />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/messages/:userId" element={<Chat />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;