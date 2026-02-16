import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, Target, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">
                Democratizing <span className="gradient-text">Real Estate</span> Investment
              </h1>
              <p className="text-lg text-muted-foreground">
                We're on a mission to make institutional-grade real estate investment accessible to everyone through blockchain technology.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-3xl font-bold text-white mb-6">Our Mission</h2>
                <p className="text-muted-foreground mb-6">
                  Estate Protocol was founded with a simple yet powerful vision: to break down the barriers that have traditionally kept everyday investors out of premium real estate markets.
                </p>
                <p className="text-muted-foreground mb-6">
                  Through tokenization, we enable fractional ownership of carefully selected properties, allowing investors to build diversified real estate portfolios with as little as $250.
                </p>
                <p className="text-muted-foreground">
                  Our platform combines the stability of real estate with the transparency and efficiency of blockchain technology.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, title: 'Security First', description: 'Bank-grade security for all transactions' },
                  { icon: Target, title: 'Curated Properties', description: 'Rigorous due diligence process' },
                  { icon: Users, title: 'Community Driven', description: '6,200+ active investors' },
                  { icon: Award, title: 'Track Record', description: '$12.37M in assets originated' },
                ].map((item, index) => (
                  <div key={index} className="glass-card p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 border-t border-white/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-4">Our Team</h2>
              <p className="text-muted-foreground">Led by experts in real estate, blockchain, and finance</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { name: 'Alex Chen', role: 'CEO & Co-Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300' },
                { name: 'Sarah Williams', role: 'CTO', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300' },
                { name: 'Michael Park', role: 'Head of Real Estate', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300' },
              ].map((member, index) => (
                <div key={index} className="glass-card p-6 text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-white mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
