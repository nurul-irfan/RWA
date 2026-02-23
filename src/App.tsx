import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Index from "./pages/Index";
import Marketplace from "./pages/Marketplace";
import PropertyDetail from "./pages/PropertyDetail";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

// User Dashboard
import UserLayout from "./pages/user/UserLayout";
import UserKYC from "./pages/user/UserKyc";
import UserProfile from "./pages/user/UserProfile";
import UserPortfolio from "./pages/user/UserPortfolio";
import UserFunds from "./pages/user/UserFund";
import UserWallets from "./pages/user/UserWallets";
import UserGovernance from "./pages/user/UserGovernance";
import UserRefer from "./pages/user/UserRefer";

import { WalletProvider } from "./providers/WalletProvider";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <WalletProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />

          <BrowserRouter>
            <Routes>
              {/* Public */}
              <Route path="/" element={<Index />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/property/:id" element={<PropertyDetail />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />

              {/* Protected User Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <UserLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="kyc" element={<UserKYC />} />
                <Route path="profile" element={<UserProfile />} />
                <Route path="portfolio" element={<UserPortfolio />} />
                <Route path="funds" element={<UserFunds />} />
                <Route path="wallets" element={<UserWallets />} />
                <Route path="governance" element={<UserGovernance />} />
                <Route path="refer" element={<UserRefer />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </WalletProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
