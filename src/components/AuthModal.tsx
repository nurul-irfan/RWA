import { useState } from "react";
import { X } from "lucide-react";
import { AppKitButton, useAppKitAccount } from "@reown/appkit/react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const AuthModal = ({ open, onClose }: Props) => {
  const [mode, setMode] = useState<"login" | "signup">("login");

  const { address } = useAppKitAccount();

  const [form, setForm] = useState({
    firstName: "",
    walletAddress: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "signup") {
      console.log("Signup Data:", form);
    } else {
      console.log("Login Data:", {
        email: form.email,
        password: form.password,
      });
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-neutral-900 rounded-2xl p-6 relative border border-white/10">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white/60 hover:text-white"
        >
          <X />
        </button>

        {/* Title */}
        <h2 className="text-xl font-semibold text-white mb-4">
          {mode === "login" ? "Login" : "Create Account"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          {/* Signup only fields */}
          {mode === "signup" && (
            <>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First Name"
                className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white"
                required
              />

              <input
                name="walletAddress"
                value={form.walletAddress || address || ""}
                onChange={handleChange}
                placeholder="Wallet Address"
                className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white"
              />
            </>
          )}

          {/* Shared fields */}
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white"
            required
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white"
            required
          />

          <button
            type="submit"
            className="mt-2 w-full py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/50 text-sm">OR</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Wallet Connect */}
        <AppKitButton />

        {/* Switch Mode */}
        <p className="text-sm text-white/60 mt-4 text-center">
          {mode === "login" ? "No account?" : "Already have an account?"}
          <button
            onClick={() =>
              setMode(mode === "login" ? "signup" : "login")
            }
            className="ml-2 text-purple-400 hover:underline"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
