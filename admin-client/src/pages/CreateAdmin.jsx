import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import getErrorMessage from "../utils/getErrorMessage";

export default function CreateAdmin() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [adminExists, setAdminExists] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api
      .get("/auth/admin/setup")
      .then(({ data }) => setAdminExists(data.adminExists))
      .catch((err) =>
        setError(getErrorMessage(err, "Could not verify admin setup status"))
      )
      .finally(() => setChecking(false));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const { data } = await api.post("/auth/admin/create", form);
      setSuccess(data.message);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create admin. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <p className="text-amber-800 font-medium">Checking setup...</p>
      </div>
    );
  }

  if (adminExists) {
    return (
      <AuthLayout
        title="Admin already exists"
        subtitle="The admin account has already been created. Use the login page to sign in."
      >
        <Link
          to="/login"
          className="block w-full py-3 rounded-lg bg-amber-600 text-white text-center font-semibold hover:bg-amber-700 transition"
        >
          Go to login
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="One-time admin setup"
      subtitle="Create the only admin account for this platform. This can be done once."
      footer={
        <Link to="/login" className="text-amber-700 font-semibold hover:underline">
          Back to login
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-100">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm border border-emerald-100">
            {success}
          </div>
        )}

        <FormField
          label="Full name"
          id="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Admin name"
          autoComplete="name"
        />

        <FormField
          label="Email"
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
          placeholder="At least 6 characters"
          autoComplete="new-password"
        />

        <button
          type="submit"
          disabled={submitting || !!success}
          className="w-full py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {submitting ? "Creating admin..." : "Create admin account"}
        </button>
      </form>
    </AuthLayout>
  );
}
