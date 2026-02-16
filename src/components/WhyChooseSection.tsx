import {
  Layers,
  TrendingUp,
  Building,
  Lock,
  Coins,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Fractional Ownership",
    description:
      "Own a piece of premium properties without needing millions in capital.",
  },
  {
    icon: TrendingUp,
    title: "Stable Yield",
    description:
      "Earn consistent rental income from professionally managed properties.",
  },
  {
    icon: Building,
    title: "Institutional Assets",
    description:
      "Access the same quality properties as institutional investors.",
  },
  {
    icon: Lock,
    title: "Blockchain Transparency",
    description:
      "Full visibility into ownership, transactions, and distributions.",
  },
  {
    icon: Coins,
    title: "Passive Income",
    description:
      "Receive automated monthly rental distributions to your wallet.",
  },
  {
    icon: BarChart3,
    title: "Property Analytics",
    description:
      "Track performance with real-time data and comprehensive reports.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/img/bg.svg')" }}
      />

      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" /> */}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4">
            WHY CHOOSE ESTATE PROTOCOL?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base lg:text-lg">
            Experience the future of real estate investment with our
            cutting-edge blockchain-powered platform.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="
                  group rounded-2xl border border-white/10
                  bg-white/5 backdrop-blur-xl
                  p-6 lg:p-7
                  hover:border-primary/40 hover:bg-white/10
                  transition-all duration-300
                "
              >
                <div className="flex items-start gap-4">
                  <div
                    className="
                      w-12 h-12 rounded-xl
                      bg-primary/15
                      flex items-center justify-center
                      group-hover:bg-primary/25
                      transition-colors
                    "
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
