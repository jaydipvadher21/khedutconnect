import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import { useAdminAuth } from "../context/AdminAuthContext";
import getErrorMessage from "../utils/getErrorMessage";

export default function Login() {
  const navigate = useNavigate();
  const { loginAdmin } = useAdminAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);

  useEffect(() => {
    api
      .get("/auth/admin/setup")
      .then(({ data }) => setNeedsSetup(!data.adminExists))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await loginAdmin(form);
      navigate("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err, "Login failed. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Admin sign in"
      subtitle="Manage users and platform settings"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-100">
            {error}
          </div>
        )}

        <FormField
          label="Admin email"
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="admin@khedutconnect.com"
          autoComplete="email"
        />

        <FormField
          label="Password"
          id="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
          autoComplete="current-password"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      {needsSetup && (
        <p className="mt-6 text-center text-xs text-gray-500">
          First-time setup?{" "}
          <Link to="/create-admin" className="text-amber-700 font-medium hover:underline">
            Create admin account
          </Link>
        </p>
      )}
    </AuthLayout>
  );
}
