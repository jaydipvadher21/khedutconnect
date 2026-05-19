import { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";
import imageUrl from "../utils/imageUrl";
import getErrorMessage from "../utils/getErrorMessage";

function OtpInput({ value, onChange, disabled }) {
  const inputs = useRef([]);

  const handleChange = (i, val) => {
    const digits = val.replace(/\D/g, "").slice(0, 1);
    const arr = value.split("");
    arr[i] = digits;
    const next = arr.join("").padEnd(6, "").slice(0, 6);
    onChange(next.trimEnd());
    if (digits && i < 5) {
      inputs.current[i + 1]?.focus();
    }
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    onChange(pasted);
    const focusIdx = Math.min(pasted.length, 5);
    inputs.current[focusIdx]?.focus();
  };

  return (
    <div className="flex gap-2 justify-center">
      {Array.from({ length: 6 }).map((_, i) => (
        <input
          key={i}
          ref={(el) => (inputs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[i] || ""}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          disabled={disabled}
          className="w-10 h-12 text-center text-lg font-bold rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition disabled:opacity-50 bg-white"
        />
      ))}
    </div>
  );
}

export default function UserDashboard() {
  const { user, refreshUser } = useAuth();
  const { t } = useLang();

  const [form, setForm] = useState({
    name: user?.name || "",
    village: user?.village || "",
    phone: user?.phone || "",
    crops: user?.crops?.join(", ") || "",
    farmingExperience: user?.farmingExperience || "",
  });
  const [emailOtp, setEmailOtp] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        village: user.village || "",
        phone: user.phone || "",
        crops: user.crops?.join(", ") || "",
        farmingExperience: user.farmingExperience || "",
      });
    }
  }, [user]);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const saveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    setMsg("");
    try {
      await api.patch("/users/profile", form);
      await refreshUser();
      setMsg(t("lang") === "gu" ? "પ્રોફાઇલ સફળતાપૂર્વક સાચવાઈ" : "Profile saved successfully");
    } catch (error) {
      setErr(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const uploadPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("image", file);
    setLoading(true);
    try {
      await api.post("/users/profile/image", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await refreshUser();
      setMsg("Profile photo updated");
    } catch (error) {
      setErr(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const sendEmailOtp = async () => {
    setErr("");
    setMsg("");
    try {
      const { data } = await api.post("/users/otp/email/send");
      setEmailOtpSent(true);
      setEmailOtp("");
      setMsg(data.message + (data.devOtp ? ` (Dev OTP: ${data.devOtp})` : ""));
    } catch (error) {
      setErr(getErrorMessage(error));
    }
  };

  const verifyEmailOtp = async () => {
    if (emailOtp.length !== 6) return;
    try {
      const { data } = await api.post("/users/otp/email/verify", { code: emailOtp });
      await refreshUser();
      setMsg(data.message);
      setEmailOtp("");
      setEmailOtpSent(false);
    } catch (error) {
      setErr(getErrorMessage(error));
      setEmailOtp("");
    }
  };

  const sendPhoneOtp = async () => {
    setErr("");
    setMsg("");
    try {
      const { data } = await api.post("/users/otp/phone/send");
      setPhoneOtpSent(true);
      setPhoneOtp("");
      setMsg(data.message + (data.devOtp ? ` (Dev OTP: ${data.devOtp})` : ""));
    } catch (error) {
      setErr(getErrorMessage(error));
    }
  };

  const verifyPhoneOtp = async () => {
    if (phoneOtp.length !== 6) return;
    try {
      const { data } = await api.post("/users/otp/phone/verify", { code: phoneOtp });
      await refreshUser();
      setMsg(data.message);
      setPhoneOtp("");
      setPhoneOtpSent(false);
    } catch (error) {
      setErr(getErrorMessage(error));
      setPhoneOtp("");
    }
  };

  const fields = [
    { name: "name", label: t("fullName"), type: "text" },
    { name: "village", label: t("village"), type: "text" },
    { name: "phone", label: t("mobileNumber"), type: "tel" },
    { name: "crops", label: t("crops"), type: "text" },
    { name: "farmingExperience", label: t("farmingExperience"), type: "text" },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t("myProfile")}</h1>

      {msg && <div className="p-3 rounded-lg bg-emerald-50 text-emerald-800 text-sm border border-emerald-100">{msg}</div>}
      {err && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-100">{err}</div>}

      {/* Photo */}
      <section className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {user?.profileImage ? (
            <img
              src={imageUrl(user.profileImage)}
              alt=""
              className="w-24 h-24 rounded-full object-cover border-4 border-emerald-100"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-3xl text-emerald-700 font-bold">
              {user?.name?.[0]}
            </div>
          )}
          <div>
            <label className="cursor-pointer px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition">
              {t("uploadPhoto")}
              <input type="file" accept="image/*" className="hidden" onChange={uploadPhoto} />
            </label>
            <p className="mt-2 text-xs text-gray-500">{t("photoHint")}</p>
          </div>
        </div>
      </section>

      {/* Profile form */}
      <form onSubmit={saveProfile} className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4 shadow-sm">
        <h2 className="font-semibold text-gray-900">{t("profileDetails")}</h2>
        {fields.map(({ name, label, type }) => (
          <div key={name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              name={name}
              type={type}
              value={form[name]}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-emerald-600 text-white font-semibold disabled:opacity-60 hover:bg-emerald-700 transition"
        >
          {loading ? t("saving") : t("saveProfile")}
        </button>
      </form>

      {/* Email OTP */}
      <section className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4 shadow-sm">
        <h2 className="font-semibold text-gray-900">{t("verifyEmail")}</h2>
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-600 flex-1">{user?.email}</p>
          <span
            className={`inline-block text-xs px-2 py-1 rounded font-medium ${
              user?.emailVerified
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {user?.emailVerified ? `✓ ${t("verifiedStatus")}` : t("notVerified")}
          </span>
        </div>
        {!user?.emailVerified && (
          <div className="space-y-4">
            {!emailOtpSent ? (
              <button
                type="button"
                onClick={sendEmailOtp}
                className="w-full py-2.5 rounded-lg border-2 border-emerald-500 text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition"
              >
                📧 {t("sendOtpEmail")}
              </button>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 text-center">
                  {t("lang") === "gu"
                    ? "ઈ-મેઇલ પર OTP મોકલ્યો છે. નીચે દાખલ કરો:"
                    : "OTP sent to your email. Enter below:"}
                </p>
                <OtpInput value={emailOtp} onChange={setEmailOtp} />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={sendEmailOtp}
                    className="flex-1 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
                  >
                    ↺ Resend
                  </button>
                  <button
                    type="button"
                    onClick={verifyEmailOtp}
                    disabled={emailOtp.length !== 6}
                    className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold disabled:opacity-50 hover:bg-emerald-700 transition"
                  >
                    {t("verify")}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Phone OTP */}
      <section className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4 shadow-sm">
        <h2 className="font-semibold text-gray-900">{t("verifyMobile")}</h2>
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-600 flex-1">
            {user?.phone || t("addMobileFirst")}
          </p>
          {user?.phone && (
            <span
              className={`inline-block text-xs px-2 py-1 rounded font-medium ${
                user?.phoneVerified
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {user?.phoneVerified ? `✓ ${t("verifiedStatus")}` : t("notVerified")}
            </span>
          )}
        </div>
        {!user?.phoneVerified && user?.phone && (
          <div className="space-y-4">
            {!phoneOtpSent ? (
              <button
                type="button"
                onClick={sendPhoneOtp}
                className="w-full py-2.5 rounded-lg border-2 border-emerald-500 text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition"
              >
                📱 {t("sendOtpMobile")}
              </button>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 text-center">
                  {t("lang") === "gu"
                    ? "મોબાઇલ પર OTP મોકલ્યો છે. નીચે દાખલ કરો:"
                    : "OTP sent to your mobile. Enter below:"}
                </p>
                <OtpInput value={phoneOtp} onChange={setPhoneOtp} />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={sendPhoneOtp}
                    className="flex-1 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
                  >
                    ↺ Resend
                  </button>
                  <button
                    type="button"
                    onClick={verifyPhoneOtp}
                    disabled={phoneOtp.length !== 6}
                    className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold disabled:opacity-50 hover:bg-emerald-700 transition"
                  >
                    {t("verify")}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}