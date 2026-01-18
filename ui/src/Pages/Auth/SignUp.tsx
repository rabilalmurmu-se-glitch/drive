import React, { useState } from "react";
import {
  FaUser,
  FaLock,
  FaEnvelope,
  FaBirthdayCake,
  FaVenusMars,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { signup, validateSignupPayload } from "./auth";
import { toast } from "sonner";

const Signup: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: String(formData.get("firstName") || "").trim(),
      lastName: String(formData.get("lastName") || "").trim(),
      gender: String(formData.get("gender") || "").trim(),
      dob: String(formData.get("dob") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      username: String(formData.get("username") || "").trim(),
      password: String(formData.get("password") || ""),
      confirmPassword: String(formData.get("confirmPassword") || ""),
    };

    /* --------------------
       Client Validation
    ---------------------*/
    const { valid, errors } = validateSignupPayload(payload);

    if (!valid) {
      const firstError =
        errors && Object.values(errors as Record<string, string>)[0];
      toast.error(firstError || "❌ Invalid input.");
      return;
    }

    /* --------------------
       API Call
    ---------------------*/
    try {
      setLoading(true);

      const response = await signup(payload);

      if (!response.success) {
        const apiError =
          response.message ||
          (response.errors &&
            Object.values(response.errors as Record<string, string>)[0]);

        toast.error(apiError || "❌ Signup failed.");
        return;
      }

      toast.success("✅ Signup successful! Please log in.");
      form.reset();
    } catch (err) {
      toast.error("🚨 Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--color-bg))]">
      <div className="w-full max-w-lg bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text))]">
            Create Account
          </h1>
          <p className="mt-2 text-[rgb(var(--color-muted))]">
            Sign up to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* First & Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <Input
              icon={<FaUser />}
              name="firstName"
              placeholder="First name"
            />
            <Input icon={<FaUser />} name="lastName" placeholder="Last name" />
          </div>

          {/* Gender */}
          <Select icon={<FaVenusMars />} name="gender" />

          {/* Date of Birth */}
          <Input icon={<FaBirthdayCake />} type="date" name="dob" />

          {/* Email */}
          <Input
            icon={<FaEnvelope />}
            type="email"
            name="email"
            placeholder="Email address"
          />

          {/* Username */}
          <Input icon={<FaUser />} name="username" placeholder="Username" />

          {/* Password */}
          <Input
            icon={<FaLock />}
            type="password"
            name="password"
            placeholder="Password"
          />

          {/* Confirm Password */}
          <Input
            icon={<FaLock />}
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[rgb(var(--color-accent))] text-white font-semibold disabled:opacity-60 transition"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-[rgb(var(--color-muted))] mt-6">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-[rgb(var(--color-accent))] font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

const Input = ({ icon, ...props }: any) => (
  <div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
      {icon}
    </span>
    <input
      {...props}
      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[rgb(var(--color-bg))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))]/40"
    />
  </div>
);
const Select = ({ icon, ...props }: any) => (
  <div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
      {icon}
    </span>
    <select
      {...props}
      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[rgb(var(--color-bg))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))]/40"
    >
      <option value="">Select gender</option>
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="other">Other</option>
    </select>
  </div>
);
