import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import PropertyCard from "@/components/PropertyCard";
import HowEstateProtocolWorks from "@/components/HowEstateProtocolWorks";
import WhyChooseSection from "@/components/WhyChooseSection";
import PartnersSection from "@/components/PartnersSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { properties } from "@/data/mockData";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AssetsOriginatedSection from "@/components/AssetsOriginatedSection";
// import HowEstateProtocolWorks from "@/components/HowEstateProtocolWorks";

const Index = () => {
  const featuredProperties = properties.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <HeroSection />
        <PartnersSection />

        <AssetsOriginatedSection />
        <HowEstateProtocolWorks />
        <StatsSection />

        {/* Featured Properties */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-2">
                  Featured Properties
                </h2>
                <p className="text-muted-foreground">
                  Explore our top investment opportunities
                </p>
              </div>
              <Link
                to="/marketplace"
                className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
              >
                View All Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <WhyChooseSection />
        <CTASection />

        <FAQSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
