import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HiOutlineBell, HiOutlineSearch } from "react-icons/hi";

export default function HomeNavbar() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="KhedutConnect"
            className="w-25 h-25 object-contain"
          />

          <span className="text-xl font-bold text-emerald-700">
            KhedutConnect
          </span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="search"
              placeholder="Search crops, diseases, tips..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-300"
              disabled
              aria-label="Search (coming soon)"
            />
          </div>
        </div>

        <nav className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated && (
            <button
              type="button"
              className="p-2 rounded-lg text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition"
              aria-label="Notifications (coming soon)"
            >
              <HiOutlineBell className="w-5 h-5" />
            </button>
          )}

          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium text-emerald-800 hover:bg-emerald-50 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 sm:px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition"
              >
                Join free
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
