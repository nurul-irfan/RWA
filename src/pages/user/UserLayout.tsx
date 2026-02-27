import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  User,
  PieChart,
  Wallet,
  Vote,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";

const UserLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: ShieldCheck, label: "KYC", path: "/dashboard/kyc" },
    { icon: User, label: "Profile", path: "/dashboard/profile" },
    { icon: PieChart, label: "Portfolio", path: "/dashboard/portfolio" },
    { icon: Wallet, label: "fund", path: "/dashboard/funds" },

    { icon: Wallet, label: "Wallets", path: "/dashboard/wallets" },
    // { icon: Vote, label: "Governance", path: "/dashboard/governance" },
    // { icon: Users, label: "Refer & Earn", path: "/dashboard/refer" },
  ];

  // ✅ Auto close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();

    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Overlay (mobile only) */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64
        bg-card/60 backdrop-blur-xl border-r border-white/5
        transform transition-transform duration-300
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-white/5">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3"
            >
              <img
                src="/logo/logo.svg"
                alt="Estate Protocol"
                className="h-8 sm:h-10 object-contain"
              />
            </Link>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive
                      ? "bg-primary/20 text-primary"
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/5">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white w-full"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-card/30 backdrop-blur-xl">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 lg:hidden"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>

          <div className="flex items-center gap-4 ml-auto">
            {/* <div className="text-right">
              <p className="text-sm font-medium text-white">Wallet User</p>
              <p className="text-xs text-muted-foreground">0xA9...F3d2</p>
            </div> */}
            <appkit-button />
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <button
                className="p-2.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition shadow-lg"
                title="Go to Dashboard"
              >
                <User className="w-5 h-5 text-white" />
              </button>{" "}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
