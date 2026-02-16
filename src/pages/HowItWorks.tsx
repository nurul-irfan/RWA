import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HowEstateProtocolWorks from "@/components/HowEstateProtocolWorks";
import WhyChooseSection from "@/components/WhyChooseSection";
import CTASection from "@/components/CTASection";

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient" />
          <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
              How It <span className="gradient-text">Works</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn how to start investing in tokenized real estate and earn
              passive income
            </p>
          </div>
        </section>

        <HowEstateProtocolWorks />
        <WhyChooseSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default HowItWorks;
