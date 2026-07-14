import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import Navbar from "../components/layout/Navbar";
import Home from "../pages/Home";
import Explore from "../pages/Explore";
import BusinessDetail from "../pages/BusinessDetail";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import OwnerDashboard from "../pages/owner/OwnerDashboard";
import CreateBusiness from "../pages/owner/CreateBusiness";
import PendingListings from "../pages/admin/PendingListings";
import Profile from "../pages/user/Profile";

const ProtectedRoute = ({ children }) => {
  const token = useAuthStore((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
};

const RoleRoute = ({ children, roles }) => {
  const user = useAuthStore((s) => s.user);
  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/business/:id" element={<BusinessDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["owner"]}>
                  <OwnerDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner/create"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["owner"]}>
                  <CreateBusiness />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/listings"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["admin"]}>
                  <PendingListings />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
