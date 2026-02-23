import { useEffect, useState } from "react";
import { X, Mail, Lock, User, Wallet, Loader2 } from "lucide-react";
import { AppKitButton, useAppKitAccount } from "@reown/appkit/react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

type Props = {
  open: boolean;
  onClose: () => void;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const AuthModal = ({ open, onClose }: Props) => {
  const { address } = useAppKitAccount();
  const { login: saveToken } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (address) setForm((prev) => ({ ...prev, wallet: address }));
  }, [address]);

  useEffect(() => {
    if (!open || !address || mode === "signup") return;
    walletLogin();
  }, [address, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const parseResponse = async (res: Response) => {
    const type = res.headers.get("content-type");
    return type?.includes("application/json") ? res.json() : null;
  };

  const loginUser = async () => {
    const res = await fetch(`${API_BASE_URL}/api/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.email, password: form.password }),
    });
    const data = await parseResponse(res);
    if (!res.ok || !data?.token) throw new Error(data?.message || "Login failed");
    saveToken(data.token);
    navigate("/dashboard/profile");
    onClose();
  };

  const walletLogin = async () => {
    if (!address) return;
    setLoading(true);
    setError("");
    try {
      const nonceRes = await fetch(`${API_BASE_URL}/api/users/createNonce`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallet: address }),
      });
      const nonceData = await parseResponse(nonceRes);
      if (!nonceRes.ok || !nonceData?.nonce) throw new Error("Failed to get nonce");

      const message = `Sign this message to login: ${nonceData.nonce}`;
      if (!window.ethereum) throw new Error("Wallet provider not found");

      const signature = await window.ethereum.request({
        method: "personal_sign",
        params: [message, address],
      });

      const verifyRes = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallet: address, signature }),
      });

      const verifyData = await parseResponse(verifyRes);
      if (!verifyRes.ok || !verifyData?.token) throw new Error("Wallet login failed");

      saveToken(verifyData.token);
      navigate("/dashboard/profile");
      onClose();
    } catch (err: any) {
      setError(err.message || "Wallet login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const res = await fetch(`${API_BASE_URL}/api/users/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await parseResponse(res);
        if (!res.ok) throw new Error(data?.message || "Signup failed");
      }
      await loginUser();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md overflow-hidden bg-neutral-950 border border-white/10 rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-pink-600/20 rounded-full blur-3xl" />

        <div className="relative p-8">
          <button onClick={onClose} className="absolute right-6 top-6 text-white/40 hover:text-white transition-colors">
            <X size={20} />
          </button>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-sm text-white/50 mt-1">
              {mode === "login" ? "Enter your details to access your portal" : "Join the future of real estate protocol"}
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex p-1 bg-white/5 rounded-xl mb-6">
            <button 
              onClick={() => setMode("login")}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === "login" ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"}`}
            >
              Login
            </button>
            <button 
              onClick={() => setMode("signup")}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === "signup" ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="relative">
                <User className="absolute left-3 top-3 text-white/30" size={18} />
                <input
                  name="userName"
                  value={form.userName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/20 focus:border-purple-500/50 outline-none transition-all"
                  required
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-3 text-white/30" size={18} />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/20 focus:border-purple-500/50 outline-none transition-all"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3 text-white/30" size={18} />
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/20 focus:border-purple-500/50 outline-none transition-all"
                required
              />
            </div>

            {error && <p className="text-red-400 text-xs bg-red-400/10 p-2 rounded-lg border border-red-400/20">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/20 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="animate-spin" size={18} />}
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
            <span className="relative bg-neutral-950 px-4 text-xs font-medium text-white/30 uppercase tracking-widest">Or continue with</span>
          </div>

          <div className="space-y-3">
            <div className="[&>*]:!w-full [&>*]:!justify-center">
                <AppKitButton />
            </div>
            {address && (
                <button
                onClick={walletLogin}
                className="w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                <Wallet size={16} />
                One-tap Wallet Login
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;