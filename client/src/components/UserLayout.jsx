import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";
import imageUrl from "../utils/imageUrl";
import AIChatbot from "./AIChatbot";
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlinePhotograph,
  HiOutlineChat,
  HiOutlineLogout,
} from "react-icons/hi";

export default function UserLayout() {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLang();

  const nav = [
    { to: "/feed", label: t("feed"), icon: HiOutlineHome },
    { to: "/crop", label: t("cropHelp"), icon: HiOutlinePhotograph },
    { to: "/experts", label: t("experts"), icon: HiOutlineChat },
    { to: "/dashboard", label: t("profile"), icon: HiOutlineUser },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7f4] flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-emerald-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/feed" className="flex items-center ">
            <img
              src="/logo.png"
              alt="KhedutConnect"
              className="w-20 h-20 object-contain"
            />
            <span className="text-xl font-bold text-emerald-700">
              KhedutConnect
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/messages"
              className="text-sm font-medium text-emerald-700 hover:text-emerald-900"
            >
              {t("messages")}
            </Link>

            {/* Language Toggle Slider */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language"
              className="relative inline-flex items-center w-20 h-8 rounded-full border border-emerald-200 bg-emerald-50 transition-all hover:border-emerald-400 overflow-hidden shrink-0"
            >
              {/* Sliding pill */}
              <span
                className={`absolute top-0.5 bottom-0.5 w-[38px] rounded-full bg-emerald-600 shadow transition-all duration-300 ${
                  lang === "gu" ? "left-0.5" : "left-[38px]"
                }`}
              />
              {/* Labels */}
              <span
                className={`relative z-10 w-10 text-center text-xs font-semibold transition-colors duration-300 ${
                  lang === "gu" ? "text-white" : "text-emerald-600"
                }`}
              >
                ગુ
              </span>
              <span
                className={`relative z-10 w-10 text-center text-xs font-semibold transition-colors duration-300 ${
                  lang === "en" ? "text-white" : "text-emerald-600"
                }`}
              >
                EN
              </span>
            </button>

            <div className="flex items-center gap-2">
              {user?.profileImage ? (
                <img
                  src={imageUrl(user.profileImage)}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover border border-emerald-200"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-sm font-medium text-emerald-700">
                  {user?.name?.[0]}
                </div>
              )}
              <span className="hidden md:inline text-sm font-medium text-gray-700 max-w-[120px] truncate">
                {user?.name}
              </span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="p-2 text-gray-500 hover:text-red-600"
              aria-label={t("logout")}
            >
              <HiOutlineLogout className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 pb-24 md:pb-6 md:pl-16">
        <Outlet />
      </main>

      {/* AI Chatbot */}
      <AIChatbot />

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-100 z-40">
        <div className="flex justify-around py-2">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1 text-xs ${
                  isActive ? "text-emerald-600 font-semibold" : "text-gray-500"
                }`
              }
            >
              <Icon className="w-6 h-6" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Desktop sidebar nav */}
      <nav className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col gap-2 z-30">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            className={({ isActive }) =>
              `p-3 rounded-xl shadow-sm border transition ${
                isActive
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white text-gray-600 border-emerald-100 hover:border-emerald-300"
              }`
            }
          >
            <Icon className="w-5 h-5" />
          </NavLink>
        ))}
      </nav>
    </div>
  );
}