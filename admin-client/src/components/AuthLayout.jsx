import { Link } from "react-router-dom";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-amber-900 font-bold text-2xl"
          >
            <span className="text-3xl" aria-hidden>
              🌾
            </span>
            KhedutConnect Admin
          </Link>
          <p className="mt-1 text-sm font-medium text-amber-700">
            Platform management
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-amber-900/5 border border-amber-100 p-8">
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
