import React, { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { login, validateLoginPayload, type LoginErrorKeys } from "./auth";
import { toast } from "sonner";
import { LocalStorage } from "../../utils/localStorage";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const formData = new FormData(e.currentTarget);
    const username = String(formData.get("username") || "").trim();
    const password = String(formData.get("password") || "");

    /* --------------------
       Client-side validation
    ---------------------*/
    const { valid, errors } = validateLoginPayload({ username, password });

    if (!valid) {
      toast.error(
        errors
          ? Object.values(errors as Record<LoginErrorKeys, string>)[0]
          : "❌ Invalid input.",
      );
      return;
    }

    setLoading(true);

    /* --------------------
       API Call
    ---------------------*/
    const response = await login({ username, password });

    setLoading(false);

    if (!response.success) {
      toast.error(
        response.message ||
          (response.errors && Object.values(response.errors)[0]) ||
          "❌ Login failed.",
      );
      return;
    }

    /* --------------------
       Success
    ---------------------*/
    const { token, user } = response.data.data;

    LocalStorage.setItem("token", token);
    LocalStorage.setItem("user", user);
    LocalStorage.setItem("loggedIn", "true");

    toast.success("✅ Login successful!");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--color-bg))]">
      <div
        className="
          w-full max-w-md
          bg-[rgb(var(--color-surface))]
          border border-[rgb(var(--color-border))]
          rounded-2xl shadow-lg p-8
        "
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text))]">
            Welcome Back
          </h1>
          <p className="mt-2 text-[rgb(var(--color-muted))]">
            Login to your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-muted))]" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              autoComplete="username"
              disabled={loading}
              className="
                w-full pl-10 pr-4 py-3 rounded-xl
                bg-[rgb(var(--color-bg))]
                border border-[rgb(var(--color-border))]
                text-[rgb(var(--color-text))]
                placeholder:text-[rgb(var(--color-muted))]
                focus:outline-none
                focus:ring-2 focus:ring-[rgb(var(--color-accent))]/40
                disabled:opacity-60
              "
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-muted))]" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              autoComplete="current-password"
              disabled={loading}
              className="
                w-full pl-10 pr-4 py-3 rounded-xl
                bg-[rgb(var(--color-bg))]
                border border-[rgb(var(--color-border))]
                text-[rgb(var(--color-text))]
                placeholder:text-[rgb(var(--color-muted))]
                focus:outline-none
                focus:ring-2 focus:ring-[rgb(var(--color-accent))]/40
                disabled:opacity-60
              "
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full py-3 rounded-xl
              bg-[rgb(var(--color-accent))]
              text-white font-semibold
              hover:bg-[rgb(var(--color-accent))]/90
              transition
              disabled:opacity-70
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-[rgb(var(--color-muted))] mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="
              text-[rgb(var(--color-accent))]
              font-medium
              hover:underline
            "
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
