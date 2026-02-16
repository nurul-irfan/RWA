import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: '1',
    title: 'The Future of Real Estate Investment: Tokenization Explained',
    excerpt: 'Discover how blockchain technology is revolutionizing the way we invest in real estate...',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
    author: 'Alex Chen',
    date: 'Jan 15, 2024',
    category: 'Education',
  },
  {
    id: '2',
    title: 'Why Fractional Ownership is the Next Big Thing',
    excerpt: 'Learn how fractional ownership is making premium real estate accessible to everyone...',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    author: 'Sarah Williams',
    date: 'Jan 10, 2024',
    category: 'Insights',
  },
  {
    id: '3',
    title: 'How to Build a Diversified Real Estate Portfolio',
    excerpt: 'A comprehensive guide to building a balanced portfolio with tokenized properties...',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    author: 'Michael Park',
    date: 'Jan 5, 2024',
    category: 'Strategy',
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient" />
          <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">Blog</span> & Insights
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest news, insights, and educational content about tokenized real estate
            </p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article key={post.id} className="glass-card overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="status-badge status-open">{post.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                    <Link
                      to="#"
                      className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
