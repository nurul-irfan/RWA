import AdminLayout from "@/components/admin/AdminLayout";
import { Settings, DollarSign, Palette, User, Shield } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const AdminSettings = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Manage platform settings and preferences
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Platform Settings */}
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Settings className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-white">Platform Settings</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Platform Fee (%)
                </label>
                <input
                  type="number"
                  className="input-glass"
                  defaultValue="2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Currency Display
                </label>
                <select className="input-glass">
                  <option value="usd">USD ($)</option>
                  <option value="eur">EUR (€)</option>
                  <option value="gbp">GBP (£)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Minimum Investment
                </label>
                <input
                  type="number"
                  className="input-glass"
                  defaultValue="250"
                />
              </div>
            </div>

            <button
              onClick={() =>
                toast({
                  title: "Dev Mode",
                  description: "Settings cannot be saved in Dev mode.",
                })
              }
              className="btn-wallet mt-6"
            >
              Save Changes
            </button>
          </div>

          {/* Admin Profile */}
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <User className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-semibold text-white">Admin Profile</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="input-glass"
                  defaultValue="Admin User"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="input-glass"
                  defaultValue="admin@estateprotocol.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  className="input-glass"
                  placeholder="Enter new password"
                />
              </div>
            </div>

            <button
              onClick={() =>
                toast({
                  title: "Dev Mode",
                  description: "Profile cannot be updated in Dev mode.",
                })
              }
              className="btn-wallet mt-6"
            >
              Update Profile
            </button>
          </div>

          {/* Theme Settings */}
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-white">Theme Settings</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <span className="text-white">Dark Mode</span>
                <div className="w-12 h-6 rounded-full bg-primary relative">
                  <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <span className="text-white">Compact View</span>
                <div className="w-12 h-6 rounded-full bg-white/20 relative">
                  <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-semibold text-white">Security</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <p className="text-white font-medium">
                    Two-Factor Authentication
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security
                  </p>
                </div>
                <button
                  onClick={() =>
                    toast({
                      title: "Dev Mode",
                      description: "2FA setup not available in Dev.",
                    })
                  }
                  className="px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-medium hover:bg-primary/30 transition-colors"
                >
                  Enable
                </button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <p className="text-white font-medium">Session Timeout</p>
                  <p className="text-sm text-muted-foreground">
                    Auto logout after inactivity
                  </p>
                </div>
                <select className="input-glass w-32">
                  <option>30 min</option>
                  <option>1 hour</option>
                  <option>4 hours</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
