import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import toast from "react-hot-toast";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">
          📍 LocalLens
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/explore"
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Explore
          </Link>

          {!user ? (
            <>
              <Link
                to="/login"
                className="text-sm text-gray-600 hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {user.role === "owner" && (
                <Link
                  to="/owner/dashboard"
                  className="text-sm text-gray-600 hover:text-blue-600"
                >
                  Dashboard
                </Link>
              )}
              {user.role === "admin" && (
                <Link
                  to="/admin/listings"
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Admin
                </Link>
              )}
              <Link
                to="/profile"
                className="text-sm text-gray-600 hover:text-blue-600"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-500 hover:text-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
