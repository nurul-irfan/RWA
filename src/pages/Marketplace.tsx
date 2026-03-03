import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/mockData";
import { Search, SlidersHorizontal } from "lucide-react";
import { useGetAllProperties } from "@/api/useProperty";
import { zeroAddress } from "viem";

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data, isLoading, isError, error, refetch } =
    useGetAllProperties();
  console.log({ data, isLoading, isError, error, refetch })

  if (isLoading) return <p>Loading properties...</p>;

  if (isError)
    return (
      <div>
        <p>Error: {(error as Error).message}</p>
        <button onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );

  if (!data?.length)
    return <p>No properties found.</p>;

  const filteredProperties = data.filter((property) => {
    const tokenAddress = property?.onchain?.rwaToken;

    const hasValidToken =
      tokenAddress !== zeroAddress;

    const matchesSearch =
      property?.onchain?.rwaToken?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property?.onchain?.countryCodes.includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || property.investmentStatus === statusFilter;

    return hasValidToken && matchesSearch && matchesStatus;;
  });


  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center py-16">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
              INVEST IN <span className="gradient-text">REAL ESTATE</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              & START EARNING A PASSIVE RENTAL
            </p>
            <p className="text-xl text-white font-semibold">INCOME</p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-white/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-glass pl-12"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setStatusFilter("all")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${statusFilter === "all"
                  ? "bg-primary text-white"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10"
                  }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter("open")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${statusFilter === "open"
                  ? "bg-accent text-accent-foreground"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10"
                  }`}
              >
                Open
              </button>
              <button
                onClick={() => setStatusFilter("rented")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${statusFilter === "rented"
                  ? "bg-primary text-white"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10"
                  }`}
              >
                Rented
              </button>
              <button
                onClick={() => setStatusFilter("sold")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${statusFilter === "sold"
                  ? "bg-orange-500 text-white"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10"
                  }`}
              >
                Sold Out
              </button>
            </div>

            <button className="p-3 rounded-xl bg-white/5 text-muted-foreground hover:bg-white/10 transition-colors">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing{" "}
              <span className="text-white font-medium">
                {filteredProperties.length}
              </span>{" "}
              properties
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No properties found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Marketplace;
