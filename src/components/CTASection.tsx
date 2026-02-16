import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        {/* <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" /> */}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="glass-card p-8 lg:p-16 text-center neon-border">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
            Own fractions of revenue generating real estate and
          </h2>
          <p className="text-xl lg:text-2xl text-muted-foreground mb-8">
            start building your real estate portfolio.
          </p>

          <Link
            to="/marketplace"
            className="btn-wallet inline-flex items-center gap-2"
          >
            View Properties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;  
