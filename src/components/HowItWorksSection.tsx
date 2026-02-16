import { Building2, Coins, Shield, Wallet } from "lucide-react";

const HowEstateProtocolWorks = () => {
  const steps = [
    {
      icon: Building2,
      title: "Select a Property",
      description:
        "Choose from our curated selection of institutional-grade real estate investments.",
      step: "01",
    },
    {
      icon: Coins,
      title: "Choose Number of Tokens",
      description:
        "Decide how many tokens to purchase based on your investment goals.",
      step: "02",
    },
    {
      icon: Shield,
      title: "Invest Securely",
      description:
        "Complete your purchase using your connected Web3 wallet securely.",
      step: "03",
    },
    {
      icon: Wallet,
      title: "Earn Rental Income",
      description:
        "Receive monthly rental distributions directly to your wallet.",
      step: "04",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
            HOW ESTATE PROTOCOL WORKS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Start investing in tokenized real estate in just a few simple steps
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="glass-card p-8 h-full hover:border-primary/30 transition-all duration-300">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary font-bold">{step.step}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-8 z-10">
                    <div className="w-full h-full rounded-full bg-card border border-white/10 flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowEstateProtocolWorks;
