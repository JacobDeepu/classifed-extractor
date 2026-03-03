"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Layout } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        router.push("/");
        router.refresh();
      } else {
        const data = await response.json();
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center space-x-3 mb-10">
          <div className="bg-primary p-2.5 rounded-2xl shadow-sm">
            <Layout className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">
            Classified<span className="text-primary">Extractor</span>
          </h1>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-3xl shadow-xl border border-border space-y-6"
        >
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold text-foreground">Welcome Back</h2>
            <p className="text-sm text-muted-foreground">
              Sign in to manage your extractions
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-xs font-bold p-3 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-1">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
                <User className="w-3 h-3" /> Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
                placeholder="Enter username"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
                <Lock className="w-3 h-3" /> Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-black text-sm uppercase tracking-widest hover:opacity-90 active:scale-[0.98] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/20"
          >
            {isLoading ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-muted-foreground font-medium">
          &copy; 2026 Classified Extractor Secure Access
        </p>
      </div>
    </main>
  );
}
