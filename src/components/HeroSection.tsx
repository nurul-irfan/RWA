import { Link } from "react-router-dom";
import { ArrowRight, Play, Shield, TrendingUp, Users } from "lucide-react";
import heroImage from "@/assets/hero-city.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-muted-foreground">
                Built on <span className="text-white">Arbitrum</span>
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              <span className="gradient-text">TOKENIZED</span>
              <br />
              REAL ESTATE
              <br />
              <span className="text-white/80">MARKETPLACE</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Invest in institutional-grade real estate in fractions. Own
              premium properties, earn rental income, and build wealth through
              blockchain-powered investments.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                to="/marketplace"
                className="btn-wallet flex items-center gap-2"
              >
                View Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="btn-outline-glow flex items-center gap-2">
                <Play className="w-4 h-4" />
                Watch Dev
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-white">$12.37M</p>
                  <p className="text-xs text-muted-foreground">
                    Assets Originated
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-white">6,200+</p>
                  <p className="text-xs text-muted-foreground">
                    Active Investors
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-white">13.6%</p>
                  <p className="text-xs text-muted-foreground">Average APY</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative animate-float">
              <img
                src={heroImage}
                alt="Futuristic City"
                className="w-full h-auto rounded-3xl"
              />
              {/* Floating Cards */}
              <div className="absolute -left-8 top-1/4 glass-card p-4 animate-pulse-glow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Monthly Yield
                    </p>
                    <p className="font-bold text-white">+$2,450</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-8 bottom-1/4 glass-card p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Portfolio Value
                    </p>
                    <p className="font-bold text-white">$125,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
