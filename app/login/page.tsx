"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../store/useAppStore";
import { cn } from "../lib/utils";
import { Eye, EyeOff, Check } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import ToastProvider from "../components/ui/Toast";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const { theme } = useAppStore();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (!agreeTerms) {
      newErrors.terms = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Account created successfully!");

    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  const handleSocialLogin = (provider: string) => {
    toast.success(`Signing in with ${provider}...`);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="min-h-screen flex">
      <ToastProvider />

      {/* LEFT PANEL — Dark Gradient */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-dark-500">
          {/* Gradient Orbs */}
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-orange-600/40 via-red-500/30 to-transparent blur-3xl" />
          <div className="absolute bottom-20 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tl from-red-600/30 via-orange-500/20 to-transparent blur-3xl" />
          <div className="absolute top-20 left-20 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-teal-500/10 to-transparent blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-white/90" />
            </div>
            <span className="text-xl font-bold text-white">aps</span>
          </div>

          {/* Hero Text */}
          <div className="max-w-md">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-8"
            >
              Expert level Cybersecurity in{" "}
              <span className="text-teal-400">hours</span> not weeks.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-sm font-semibold text-white mb-4">
                What&apos;s included
              </h3>
              <ul className="space-y-3">
                {[
                  "Effortlessly spider and map targets to uncover hidden security flaws",
                  "Deliver high-quality, validated findings in hours, not weeks.",
                  "Generate professional, enterprise-grade security reports automatically.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-teal-400" />
                    </div>
                    <span className="text-sm text-gray-300 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Trustpilot */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-yellow-400">★</span>
              <span className="text-sm font-semibold text-white">
                Trustpilot
              </span>
            </div>
            <p className="text-white">
              <span className="text-lg font-bold">Rated 4.5/5.0</span>{" "}
              <span className="text-sm text-gray-400">(100k+ reviews)</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* RIGHT PANEL — Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white dark:bg-dark-400">
        {/* Theme Toggle */}
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-white/90" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              aps
            </span>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Sign up
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Already have an account?{" "}
              <button
                onClick={() => toast("Login page — same form!", { icon: "ℹ️" })}
                className="text-teal-500 font-medium hover:text-teal-400 transition-colors"
              >
                Log in
              </button>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* First Name */}
            <div>
              <input
                type="text"
                placeholder="First name*"
                value={formData.firstName}
                onChange={(e) =>
                  handleInputChange("firstName", e.target.value)
                }
                className={cn(
                  "w-full px-4 py-3 rounded-lg border text-sm transition-all duration-200",
                  "bg-white dark:bg-dark-300 text-gray-900 dark:text-white placeholder-gray-400",
                  "focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent",
                  errors.firstName
                    ? "border-red-500"
                    : "border-gray-300 dark:border-dark-50"
                )}
                aria-label="First name"
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && (
                <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <input
                type="text"
                placeholder="Last name*"
                value={formData.lastName}
                onChange={(e) =>
                  handleInputChange("lastName", e.target.value)
                }
                className={cn(
                  "w-full px-4 py-3 rounded-lg border text-sm transition-all duration-200",
                  "bg-white dark:bg-dark-300 text-gray-900 dark:text-white placeholder-gray-400",
                  "focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent",
                  errors.lastName
                    ? "border-red-500"
                    : "border-gray-300 dark:border-dark-50"
                )}
                aria-label="Last name"
                aria-invalid={!!errors.lastName}
              />
              {errors.lastName && (
                <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email address*"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={cn(
                  "w-full px-4 py-3 rounded-lg border text-sm transition-all duration-200",
                  "bg-white dark:bg-dark-300 text-gray-900 dark:text-white placeholder-gray-400",
                  "focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent",
                  errors.email
                    ? "border-red-500"
                    : "border-gray-300 dark:border-dark-50"
                )}
                aria-label="Email address"
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password (8+ characters)*"
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  className={cn(
                    "w-full px-4 py-3 pr-12 rounded-lg border text-sm transition-all duration-200",
                    "bg-white dark:bg-dark-300 text-gray-900 dark:text-white placeholder-gray-400",
                    "focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent",
                    errors.password
                      ? "border-red-500"
                      : "border-gray-300 dark:border-dark-50"
                  )}
                  aria-label="Password"
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => {
                      setAgreeTerms(e.target.checked);
                      if (errors.terms) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.terms;
                          return next;
                        });
                      }
                    }}
                    className="sr-only"
                    aria-label="Agree to terms and conditions"
                  />
                  <div
                    className={cn(
                      "w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200",
                      agreeTerms
                        ? "bg-teal-500 border-teal-500"
                        : errors.terms
                        ? "border-red-500"
                        : "border-gray-300 dark:border-gray-600 group-hover:border-teal-400"
                    )}
                  >
                    {agreeTerms && <Check className="w-3 h-3 text-white" />}
                  </div>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  I agree to Aps&apos;s{" "}
                  <button
                    type="button"
                    className="text-teal-500 hover:underline font-medium"
                  >
                    Terms & Conditions
                  </button>{" "}
                  and acknowledge the{" "}
                  <button
                    type="button"
                    className="text-teal-500 hover:underline font-medium"
                  >
                    Privacy Policy
                  </button>
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-red-500 mt-1">{errors.terms}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "w-full py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300",
                "bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700",
                "shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40",
                "focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-dark-400",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-4 h-4 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Creating account...
                </span>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200 dark:bg-dark-50" />
            <span className="text-xs text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-dark-50" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-3 gap-3">
            {/* Apple */}
            <button
              onClick={() => handleSocialLogin("Apple")}
              className="flex items-center justify-center h-12 rounded-lg bg-black text-white hover:bg-gray-900 transition-colors border border-gray-800"
              aria-label="Sign in with Apple"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
            </button>

            {/* Google */}
            <button
              onClick={() => handleSocialLogin("Google")}
              className="flex items-center justify-center h-12 rounded-lg bg-white dark:bg-dark-200 hover:bg-gray-50 dark:hover:bg-dark-100 transition-colors border border-gray-300 dark:border-dark-50"
              aria-label="Sign in with Google"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            </button>

            {/* Meta */}
            <button
              onClick={() => handleSocialLogin("Meta")}
              className="flex items-center justify-center h-12 rounded-lg bg-gradient-to-r from-blue-600 to-teal-500 text-white hover:from-blue-700 hover:to-teal-600 transition-colors"
              aria-label="Sign in with Meta"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}