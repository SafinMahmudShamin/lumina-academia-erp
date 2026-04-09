"use client";

import React from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Loader2, AlertCircle } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res.error) {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
        return;
      }

      // Successful login - get session to determine role
      // In a real app, you might use a redirect strategy, but we'll fetch manually for clarity
      const sessionRes = await fetch("/api/auth/session");
      const session = await sessionRes.json();

      if (session?.user?.role) {
        const role = session.user.role;
        console.log("Logged in as:", role);

        // Role-based redirection logic
        if (role === "Super Admin") {
          router.push("/super-admin");
        } else if (role === "Teacher") {
          router.push("/teacher");
        } else {
          router.push("/dashboard");
        }
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/30 text-red-500 rounded-2xl border border-red-200 dark:border-red-900/50 animate-in fade-in slide-in-from-top-2 duration-300">
          <AlertCircle size={18} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <div className="space-y-4">
        <div className="relative group">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-playcode-purple transition-colors" size={18} />
          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-100/50 dark:bg-gray-800/50 border border-transparent focus:border-playcode-purple/30 rounded-2xl py-3.5 pl-12 pr-4 outline-none transition-all duration-200 text-sm focus:bg-white dark:focus:bg-gray-900 shadow-sm"
          />
        </div>

        <div className="relative group">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-playcode-purple transition-colors" size={18} />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-100/50 dark:bg-gray-800/50 border border-transparent focus:border-playcode-purple/30 rounded-2xl py-3.5 pl-12 pr-4 outline-none transition-all duration-200 text-sm focus:bg-white dark:focus:bg-gray-900 shadow-sm"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-semibold px-1">
        <label className="flex items-center gap-2 text-gray-500 cursor-pointer hover:text-playcode-purple transition-colors">
          <input type="checkbox" className="rounded border-gray-300 text-playcode-purple focus:ring-playcode-purple" />
          Keep me logged in
        </label>
        <button type="button" className="text-playcode-purple hover:underline">Forgot password?</button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-playcode-purple text-white font-bold rounded-2xl shadow-xl shadow-playcode-purple/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group overflow-hidden relative"
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-playcode-purple via-playcode-cyan/20 to-playcode-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {loading ? (
          <Loader2 className="animate-spin" size={20} />
        ) : (
          <span className="relative z-10 uppercase tracking-wider">Sign In to Workspace</span>
        )}
      </button>

      <p className="text-center text-xs text-gray-400 font-medium pt-4">
        Don't have an account? <button type="button" className="text-playcode-purple hover:underline font-bold">Contact Administration</button>
      </p>
    </form>
  );
}
