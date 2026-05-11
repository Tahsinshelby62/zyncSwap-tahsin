import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const result = await register(email.trim(), password);
    setLoading(false);

    if (result.ok) {
      setSuccess(true);
      setTimeout(() => navigate("/login", { replace: true }), 1500);
    } else {
      setError(result.error ?? "Registration failed");
    }
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-10"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.12) 0%, rgba(61,255,160,0.06) 40%, transparent 70%), #060c18",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className="relative w-full max-w-[440px] rounded-3xl p-8"
        style={{
          background: "#0b1120",
          border: "1px solid rgba(255,255,255,0.09)",
          boxShadow:
            "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(61,255,160,0.04)",
        }}
      >
        {/* Logo & Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <img src="/logo.png" alt="ZyncSwap" className="h-9 w-9" />
            <span className="text-lg font-bold tracking-widest">
              <span className="text-[#00d9c0]">ZYNC</span>{" "}
              <span className="text-white/90">SWAP</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Create account</h1>
          <p className="text-sm text-white/45">
            Join ZyncSwap and start trading today
          </p>
        </div>

        {/* Success */}
        {success && (
          <div
            className="mb-5 rounded-xl px-4 py-3 text-sm font-medium"
            style={{
              background: "rgba(61,255,160,0.1)",
              border: "1px solid rgba(61,255,160,0.25)",
              color: "#3dffa0",
            }}
          >
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Account created! Redirecting to login…
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="mb-5 rounded-xl px-4 py-3 text-sm font-medium"
            style={{
              background: "rgba(239,83,80,0.1)",
              border: "1px solid rgba(239,83,80,0.25)",
              color: "#ef5350",
            }}
          >
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white/65">
              Email address
            </label>
            <div
              className="flex items-center rounded-xl border px-4 py-3 transition-all focus-within:border-[rgba(61,255,160,0.4)]"
              style={{
                background: "#111827",
                borderColor: "rgba(255,255,255,0.09)",
              }}
            >
              <svg
                className="mr-3 h-4 w-4 shrink-0 text-white/30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 7L2 7" />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white/65">
              Password
            </label>
            <div
              className="flex items-center rounded-xl border px-4 py-3 transition-all focus-within:border-[rgba(61,255,160,0.4)]"
              style={{
                background: "#111827",
                borderColor: "rgba(255,255,255,0.09)",
              }}
            >
              <svg
                className="mr-3 h-4 w-4 shrink-0 text-white/30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                autoComplete="new-password"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="ml-2 shrink-0 text-white/30 hover:text-white/60 transition-colors"
              >
                {showPassword ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white/65">
              Confirm password
            </label>
            <div
              className="flex items-center rounded-xl border px-4 py-3 transition-all focus-within:border-[rgba(61,255,160,0.4)]"
              style={{
                background: "#111827",
                borderColor: "rgba(255,255,255,0.09)",
              }}
            >
              <svg
                className="mr-3 h-4 w-4 shrink-0 text-white/30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                autoComplete="new-password"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || success}
            className="mt-2 w-full rounded-2xl py-3.5 text-base font-bold text-[#060c18] transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #3dffa0 0%, #38bdf8 100%)",
              boxShadow: "0 4px 24px rgba(61,255,160,0.3)",
            }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span
                  className="inline-block h-4 w-4 rounded-full border-2 border-[#060c18]/30 border-t-[#060c18]"
                  style={{ animation: "spin 0.8s linear infinite" }}
                />
                Creating account…
              </span>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.08)" }} />
          <span className="text-xs text-white/25">or</span>
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.08)" }} />
        </div>

        {/* Login link */}
        <p className="text-center text-sm text-white/45">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold transition-colors hover:text-[#3dffa0]"
            style={{ color: "#38bdf8" }}
          >
            Sign in
          </Link>
        </p>

        {/* Security badges */}
        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-white/25">
          <div className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Encrypted
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            Hashed passwords
          </div>
        </div>
      </div>
    </div>
  );
}
