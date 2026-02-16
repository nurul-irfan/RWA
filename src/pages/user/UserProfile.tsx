import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const UserProfile = () => {
  const [formData, setFormData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    twitter: "",
  });

  const [notifications, setNotifications] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile Updated",
      description: "Your profile details have been saved successfully.",
    });
  };

  const handleVerifyTwitter = () => {
    toast({
      title: "Dev Mode",
      description: "Twitter verification is for demonstration only.",
    });
  };

  const handleOptIn = () => {
    setNotifications(!notifications);
    toast({
      title: notifications
        ? "Notifications Disabled"
        : "Notifications Enabled",
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8 ">
        <h1 className="text-2xl font-bold text-white mb-10">
          Profile Details
        </h1>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* First Name */}
          <div className="space-y-2">
            <Label className="text-white/70">
              First Name <span className="text-red-400">*</span>
            </Label>
            <Input
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className="h-12 rounded-xl bg-white/5 border-white/10 text-white placeholder:text-white/40"
              required
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <Label className="text-white/70">
              Last Name <span className="text-red-400">*</span>
            </Label>
            <Input
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              className="h-12 rounded-xl bg-white/5 border-white/10 text-white"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label className="text-white/70">
              Email <span className="text-red-400">*</span>
            </Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="h-12 rounded-xl bg-white/5 border-white/10 text-white"
              required
            />
          </div>

          {/* Twitter */}
          <div className="space-y-2">
            <Label className="text-white/70">Connect Twitter</Label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                  @
                </span>
                <Input
                  value={formData.twitter}
                  onChange={(e) =>
                    setFormData({ ...formData, twitter: e.target.value })
                  }
                  className="h-12 pl-9 rounded-xl bg-white/5 border-white/10 text-white"
                  placeholder="username"
                />
              </div>

              <Button
                type="button"
                onClick={handleVerifyTwitter}
                className="h-12 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                Verify
              </Button>
            </div>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5">
            <div>
              <h3 className="font-medium text-white">
                Turn on Notifications
              </h3>
              <p className="text-sm text-white/50">
                Never miss important announcements
              </p>
            </div>

            <Button
              type="button"
              onClick={handleOptIn}
              className={`h-10 rounded-xl px-5 ${
                notifications
                  ? "bg-green-400 text-black"
                  : "bg-white/10 text-white"
              }`}
            >
              {notifications ? "Enabled" : "Enable"}
            </Button>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="h-14 w-full rounded-xl bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-black font-semibold hover:opacity-90 active:scale-95"
          >
            Save Details
          </Button>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;
