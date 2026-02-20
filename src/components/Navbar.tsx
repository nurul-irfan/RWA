import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { useAppKitAccount } from "@reown/appkit/react";
import AuthModal from "@/components/AuthModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  /* Wallet connection state */
  const { isConnected } = useAppKitAccount();

  const location = useLocation();
  const navigate = useNavigate();

  const isDashboard = location.pathname.startsWith("/dashboard");

  const navLinks = [
    { name: "Marketplace", path: "/marketplace" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
  ];

  /* Auto-close mobile menu on route change */
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  /* Lock scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  /* Wallet connect toast */
  useEffect(() => {
    if (isConnected) {
      toast({
        title: "Wallet Connected",
        description: "Welcome to Estate Protocol",
      });
      setAuthOpen(false); // close modal after connect
    }
  }, [isConnected]);

  const handleProfileClick = () => {
    navigate("/dashboard/kyc");
  };

  return (
    <>
      <nav className="glass-navbar fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo/logo.svg"
                alt="Estate Protocol"
                className="h-8 sm:h-10 object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            {!isDashboard && (
              <div className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      location.pathname === link.path
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {!isConnected ? (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium"
                >
                  Login / Sign up
                </button>
              ) : (
                <button
                  onClick={handleProfileClick}
                  className="p-2.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition shadow-lg"
                  title="Go to Dashboard"
                >
                  <User className="w-5 h-5 text-white" />
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden p-2 text-white"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="lg:hidden absolute left-0 right-0 top-full bg-black border-t border-white/10 p-6 flex flex-col gap-6">
              {!isDashboard &&
                navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-lg font-medium text-muted-foreground"
                  >
                    {link.name}
                  </Link>
                ))}

              <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
                {!isConnected ? (
                  <button
                    onClick={() => {
                      setAuthOpen(true);
                      setIsOpen(false);
                    }}
                    className="w-full py-3 rounded-xl bg-white/10 text-white"
                  >
                    Login / Sign up
                  </button>
                ) : (
                  <button
                    onClick={handleProfileClick}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/10 text-white"
                  >
                    <User className="w-5 h-5" />
                    My Portfolio
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Auth Modal */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
};

export default Navbar;
