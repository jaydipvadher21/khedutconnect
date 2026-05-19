import { Link } from "react-router-dom";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="flex items-center ">
            <img
              src="/logo.png"
              alt="KhedutConnect"
              className="w-20 h-20 object-contain"
            />
            <span className="text-xl font-bold text-emerald-700">
              KhedutConnect
            </span>
          </Link>
          <p className="mt-1 text-sm font-medium text-emerald-600">
            Farmer Community
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-emerald-900/5 border border-emerald-100 p-8">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {subtitle ? (
            <p className="mt-1 text-sm text-gray-500 mb-6">{subtitle}</p>
          ) : (
            <div className="mb-6" />
          )}
          {children}
        </div>

        {footer && (
          <div className="mt-6 text-center text-sm text-gray-600">{footer}</div>
        )}
      </div>
    </div>
  );
}
