import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Marketplace from "./pages/Marketplace";
import PropertyDetail from "./pages/PropertyDetail";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Blog from "./pages/Blog";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProperties from "./pages/admin/AdminProperties";
import AdminTokens from "./pages/admin/AdminTokens";
import AdminInvestors from "./pages/admin/AdminInvestors";
import AdminRentalIncome from "./pages/admin/AdminRentalIncome";
import AdminCMS from "./pages/admin/AdminCMS";
import AdminSettings from "./pages/admin/AdminSettings";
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
      staleTime: 1000 * 60, // 1 minute
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
})

const App = () => (
 <QueryClientProvider client={queryClient}>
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

            {/* User Dashboard */}
            <Route path="/dashboard" element={<UserLayout />}>
              <Route path="kyc" element={<UserKYC />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="portfolio" element={<UserPortfolio />} />
              <Route path="funds" element={<UserFunds />} />
              <Route path="wallets" element={<UserWallets />} />
              <Route path="governance" element={<UserGovernance />} />
              <Route path="refer" element={<UserRefer />} />
            </Route>

            {/* Admin */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/properties" element={<AdminProperties />} />
            <Route path="/admin/tokens" element={<AdminTokens />} />
            <Route path="/admin/investors" element={<AdminInvestors />} />
            <Route path="/admin/rental-income" element={<AdminRentalIncome />} />
            <Route path="/admin/cms" element={<AdminCMS />} />
            <Route path="/admin/settings" element={<AdminSettings />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </WalletProvider>
  </QueryClientProvider>
);

export default App;
