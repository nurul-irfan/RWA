import { TrendingUp, Building2, Users, Percent } from 'lucide-react';
import { platformStats } from '@/data/mockData';

const StatsSection = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: `$${(platformStats.assetsOriginated / 1000000).toFixed(2)}M`,
      label: 'Assets Originated',
      description: 'Total value of tokenized properties',
    },
    {
      icon: Building2,
      value: platformStats.propertiesListed.toString(),
      label: 'Properties Listed',
      description: 'Premium real estate investments',
    },
    {
      icon: Users,
      value: `${(platformStats.totalInvestors / 1000).toFixed(1)}K+`,
      label: 'Investors',
      description: 'Growing community of investors',
    },
    {
      icon: Percent,
      value: `${platformStats.averageApy}%`,
      label: 'Average APY',
      description: 'Expected annual returns',
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="glass-card p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
              ASSETS ORIGINATED:
            </h2>
            <p className="text-5xl lg:text-6xl font-display font-bold gradient-text">
              $12.37m
            </p>
            <p className="text-muted-foreground mt-4">
              Powered by DeFi Innovation
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-card group hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <p className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="font-medium text-white mb-1">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
