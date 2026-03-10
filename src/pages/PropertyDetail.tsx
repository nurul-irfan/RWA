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
import { useGetPropertyById } from "@/api/useProperty";
import { formatUnits, parseEther } from "viem";
import { useInvest } from "@/api/useInvest";
import { useConnection } from "wagmi";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import Address from "@/components/Address";

const PropertyDetail = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetPropertyById(id);

  const { address } = useConnection();
  const { mutateAsync, isPending } = useInvest();

  const price = data?.onchain?.isApproved?.price ?? 0n;
  const decimals = 18n;

  const [investAmount, setInvestAmount] = useState<string>("");
  const available =
    (data?.onchain?.isApproved?.cap ?? 0n) -
    (data?.onchain?.isApproved?.totalSupply ?? 0n);

  const buyAmount =
    investAmount && Number(investAmount) > 0 ? parseEther(investAmount) : 0n;

  const estimatedCost =
    buyAmount > 0n ? (buyAmount * price) / 10n ** decimals : 0n;

  console.log({ data });
  if (!data) {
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

  const handleBuyTokens = async () => {
    try {
      if (!address) {
        toast({
          title: "Wallet Required",
          description: "Please connect your wallet",
          variant: "destructive",
        });
        return;
      }

      const tokenAddress = data?.onchain?.isApproved?.token as `0x${string}`;

      if (!tokenAddress) {
        toast({
          title: "Token Not Deployed",
          description: "Property token not available",
          variant: "destructive",
        });
        return;
      }

      if (!investAmount || Number(investAmount) <= 0) {
        toast({
          title: "Invalid Amount",
          description: "Enter valid token amount",
          variant: "destructive",
        });
        return;
      }

      // Convert token amount to 18 decimals
      const buyAmount = parseEther(investAmount);

      const price = data.onchain.isApproved.price;
      const decimals = 18n;

      const cost = (buyAmount * price) / 10n ** decimals;

      await mutateAsync({
        rwaToken: tokenAddress,
        account: address as `0x${string}`,
        buyAmount,
        value: cost,
      });

      toast({
        title: "Investment Successful",
        description: `Purchased ${investAmount} tokens`,
      });

      setInvestAmount("");
    } catch (error: any) {
      console.error(error);

      toast({
        title: "Transaction Failed",
        description:
          error?.shortMessage || error?.message || "Something went wrong",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = () => {
    switch (data.investmentStatus) {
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

  const images =
    data?.property_media
      ?.filter((m: any) => m.media_type === "image")
      ?.flatMap((m: any) => m.media_url) || [];

  const documents =
    data?.property_media?.filter((m: any) => m.media_type === "document") || [];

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
                {images.length > 0 ? (
                  <img
                    src={images[0]}
                    alt="Property"
                    className="w-full h-64 lg:h-96 object-cover"
                  />
                ) : (
                  <div className="w-full h-64 lg:h-96 flex items-center justify-center text-muted-foreground">
                    No Image Available
                  </div>
                )}

                {/* Thumbnail Gallery */}
                {images.length > 1 && (
                  <div className="flex gap-3 p-4 overflow-x-auto">
                    {images.map((img: string, index: number) => (
                      <img
                        key={index}
                        src={img}
                        alt="property"
                        className="w-24 h-20 object-cover rounded-lg border border-white/10"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Property Info */}
              <div className="glass-card p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {getStatusBadge()}
                </div>

                <h1 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
                  {data.name}
                </h1>

                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="w-5 h-5" />
                  <span>{data.location}</span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Bed className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{data.bedrooms}</p>
                      <p className="text-xs text-muted-foreground">Bedrooms</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Bath className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{data.bathrooms}</p>
                      <p className="text-xs text-muted-foreground">Bathrooms</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Square className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{data.area}</p>
                      <p className="text-xs text-muted-foreground">Sq Ft</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <h3 className="font-semibold text-white text-lg mb-4">
                  About This Property
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {data.description}
                </p>

                {/* Documents */}
                <h3 className="font-semibold text-white text-lg mb-4">
                  Documents
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {documents.length > 0 ? (
                    documents.map((doc: any, index: number) => (
                      <a
                        key={index}
                        href={doc.media_url?.[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <FileText className="w-5 h-5 text-primary" />
                        <span className="text-white">
                          {doc.doc_type || "Document"}
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="text-muted-foreground">
                      No documents available
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Investment Card */}
              <div className="glass-card p-6  top-24">
                <h3 className="font-semibold text-white text-lg mb-6">
                  Investment Details
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-muted-foreground">Token Price</span>
                    <span className="text-2xl font-bold text-white">
                      ${data.tokenPrice}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-muted-foreground">Expected APY</span>
                    <span className="text-2xl font-bold gradient-text">
                      {data.apy}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Tokens</span>
                    <span className="text-white font-medium">
                      {formatUnits(data?.onchain?.isApproved?.cap ?? 0n, 18)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Token Address</span>
                    <Address address={data?.onchain?.isApproved?.token} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Available</span>
                    <span className="text-white font-medium">
                      {formatUnits(
                        BigInt(data?.onchain?.isApproved?.cap ?? 0) -
                          BigInt(data?.onchain?.isApproved?.totalSupply ?? 0),
                        18,
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Monthly Rent</span>
                    <span className="text-white font-medium">
                      BNB
                      {formatUnits(
                        data?.onchain?.isApproved?.rentAmount ?? 0n,
                        18,
                      )}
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
                      {data.fundedPercent}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${data.fundedPercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Token Amount Input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-muted-foreground">
                      Enter Token Amount
                    </label>

                    <input
                      type="number"
                      min="0"
                      placeholder="e.g. 100"
                      value={investAmount}
                      onChange={(e) => setInvestAmount(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-primary transition"
                    />

                    {/* Available */}
                    <p className="text-xs text-muted-foreground">
                      Available: {formatUnits(available, 18)} tokens
                    </p>

                    {/* Estimated Cost */}
                    {estimatedCost > 0n && (
                      <p className="text-sm text-muted-foreground">
                        Estimated Cost:{" "}
                        <span className="text-white font-medium">
                          {formatUnits(estimatedCost, 18)} BNB
                        </span>
                      </p>
                    )}
                  </div>

                  {/* Buy Button */}
                  <button
                    onClick={handleBuyTokens}
                    disabled={
                      isPending ||
                      data.investmentStatus === "sold" ||
                      buyAmount <= 0n ||
                      buyAmount > available
                    }
                    className={`w-full py-4 rounded-xl font-semibold transition-all ${
                      isPending || data.investmentStatus === "sold"
                        ? "bg-white/10 text-muted-foreground cursor-not-allowed"
                        : "btn-wallet"
                    }`}
                  >
                    {isPending
                      ? "Processing..."
                      : data.investmentStatus === "sold"
                        ? "Sold Out"
                        : buyAmount > available
                          ? "Exceeds Supply"
                          : "Buy Tokens"}
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="glass-card  p-6 ">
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
