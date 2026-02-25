import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

/* ================= API ================= */
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "";

const getAuthToken = () =>
  localStorage.getItem("token") ||
  localStorage.getItem("access_token") ||
  "";

const authFetch = async (url, options = {}) => {
  const token = getAuthToken();

  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (res.status === 401) {
    localStorage.clear();
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  return res;
};

const UserProfile = () => {
  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    wallet: "",
    country: "",
  });

  const [passwordData, setPasswordData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  /* ================= FETCH USER ================= */
  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);

      const res = await authFetch(
        `${API_BASE_URL}/api/users/getKYCByUserId`
      );

      const result = await res.json();

      if (result.success && result.data) {
        const user = result.data;

        setFormData({
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.email || "",
          wallet: user.wallet || "",
          country: user.country || "",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load profile data",
      });
    } finally {
      setLoading(false);
    }
  };

  /* ================= CHANGE PASSWORD ================= */
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!passwordData.old_password) {
      return toast({ title: "Enter current password" });
    }

    if (passwordData.new_password.length < 4) {
      return toast({ title: "New password too short" });
    }

    if (passwordData.new_password !== passwordData.confirm_password) {
      return toast({ title: "Passwords do not match" });
    }

    try {
      setPasswordLoading(true);

      const res = await authFetch(
        `${API_BASE_URL}/api/users/change-password`,
        {
          method: "POST",
          body: JSON.stringify(passwordData),
        }
      );

      const result = await res.json();

      if (result.success) {
        toast({
          title: "Success",
          description: "Password updated successfully",
        });

        setPasswordData({
          old_password: "",
          new_password: "",
          confirm_password: "",
        });
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to update password",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong",
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  /* ================= UI ================= */
  if (loading) {
    return (
      <div className="text-white text-center mt-20 animate-pulse">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 space-y-8">

      {/* ================= PROFILE ================= */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8">
        <h1 className="text-2xl font-bold text-white mb-10">
          Profile Details
        </h1>

        <div className="space-y-6">

          <div className="space-y-2">
            <Label className="text-white/70">First Name</Label>
            <Input value={formData.firstName} disabled className="h-12 bg-white/5 border-white/10 text-white" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Last Name</Label>
            <Input value={formData.lastName} disabled className="h-12 bg-white/5 border-white/10 text-white" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Email</Label>
            <Input value={formData.email} disabled className="h-12 bg-white/5 border-white/10 text-white" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Wallet</Label>
            <Input value={formData.wallet} disabled className="h-12 bg-white/5 border-white/10 text-white" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Country</Label>
            <Input value={formData.country} disabled className="h-12 bg-white/5 border-white/10 text-white" />
          </div>

        </div>
      </div>

      {/* ================= SECURITY ================= */}
      <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8">
        <h2 className="text-xl font-bold text-white mb-2">
          Security & Privacy
        </h2>
        <p className="text-white/50 text-sm mb-8">
          Update your password to keep your account secure
        </p>

        <form onSubmit={handlePasswordChange} className="space-y-6">

          <div className="space-y-2">
            <Label className="text-white/70">Current Password</Label>
            <Input
              type={showPassword ? "text" : "password"}
              value={passwordData.old_password}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  old_password: e.target.value,
                })
              }
              className="h-12 bg-white/5 border-white/10 text-white"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">New Password</Label>
            <Input
              type={showPassword ? "text" : "password"}
              value={passwordData.new_password}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  new_password: e.target.value,
                })
              }
              className="h-12 bg-white/5 border-white/10 text-white"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Confirm Password</Label>
            <Input
              type={showPassword ? "text" : "password"}
              value={passwordData.confirm_password}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  confirm_password: e.target.value,
                })
              }
              className="h-12 bg-white/5 border-white/10 text-white"
              required
            />
          </div>

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-purple-400 text-sm hover:underline"
          >
            {showPassword ? "Hide passwords" : "Show passwords"}
          </button>

          <Button
            type="submit"
            disabled={passwordLoading}
            className="h-12 w-full rounded-xl bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-black font-semibold hover:opacity-90"
          >
            {passwordLoading ? "Updating..." : "Update Password"}
          </Button>

        </form>
      </div>
    </div>
  );
};

export default UserProfile;