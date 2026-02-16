import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties } from "@/data/mockData";
import {
  MapPin,
  Bed,
  Bath,
  Square,
  ArrowLeft,
  FileText,
  TrendingUp,
  Users,
  Calendar,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);

  const PropertyCard = () => {
    const { id } = useParams()
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Property Not Found
          </h1>
          <Link to="/marketplace" className="text-primary hover:underline">
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const handleBuyTokens = () => {
    toast({
      title: "Dev Mode",
      description: "Token purchase is for Devnstration purposes only.",
    });
  };

  const getStatusBadge = () => {
    switch (property.investmentStatus) {
      case "open":
        return (
          <span className="status-badge status-open text-base px-4 py-2">
            Open for Investment
          </span>
        );
      case "rented":
        return (
          <span className="status-badge status-rented text-base px-4 py-2">
            Fully Rented
          </span>
        );
      case "sold":
        return (
          <span className="status-badge bg-orange-500/20 text-orange-400 text-base px-4 py-2">
            Sold Out
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Marketplace
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="glass-card overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-64 lg:h-96 object-cover"
                />
              </div>

              {/* Property Info */}
              <div className="glass-card p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {getStatusBadge()}
                </div>

                <h1 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
                  {property.name}
                </h1>

                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="w-5 h-5" />
                  <span>{property.location}</span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Bed className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {property.bedrooms}
                      </p>
                      <p className="text-xs text-muted-foreground">Bedrooms</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Bath className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {property.bathrooms}
                      </p>
                      <p className="text-xs text-muted-foreground">Bathrooms</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Square className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{property.area}</p>
                      <p className="text-xs text-muted-foreground">Sq Ft</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <h3 className="font-semibold text-white text-lg mb-4">
                  About This Property
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {property.description}
                </p>

                {/* Documents */}
                <h3 className="font-semibold text-white text-lg mb-4">
                  Documents
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    "Property Deed",
                    "Financial Report",
                    "Legal Agreement",
                    "Inspection Report",
                  ].map((doc, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        toast({
                          title: "Dev Mode",
                          description:
                            "Document download is not available in Dev.",
                        })
                      }
                      className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                    >
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="text-white">{doc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Investment Card */}
              <div className="glass-card p-6 sticky top-24">
                <h3 className="font-semibold text-white text-lg mb-6">
                  Investment Details
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-muted-foreground">Token Price</span>
                    <span className="text-2xl font-bold text-white">
                      ${property.tokenPrice}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-muted-foreground">Expected APY</span>
                    <span className="text-2xl font-bold gradient-text">
                      {property.apy}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Tokens</span>
                    <span className="text-white font-medium">
                      {property.totalTokens.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Available</span>
                    <span className="text-white font-medium">
                      {property.availableTokens.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Monthly Rent</span>
                    <span className="text-white font-medium">
                      ${property.monthlyRent.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Funding Progress */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Funded
                    </span>
                    <span className="text-sm font-medium text-primary">
                      {property.fundedPercent}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${property.fundedPercent}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleBuyTokens}
                  disabled={property.investmentStatus === "sold"}
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${property.investmentStatus === "sold"
                      ? "bg-white/10 text-muted-foreground cursor-not-allowed"
                      : "btn-wallet"
                    }`}
                >
                  {property.investmentStatus === "sold" ? "Sold Out" : "Buy Tokens"}
                </button>
              </div>

              {/* Stats */}
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white text-lg mb-4">
                  Quick Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        Historical Returns
                      </p>
                      <p className="text-sm text-muted-foreground">
                        12.5% avg annually
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Token Holders</p>
                      <p className="text-sm text-muted-foreground">
                        248 investors
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        Next Distribution
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Feb 15, 2024
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
