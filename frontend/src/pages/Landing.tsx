import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MessageCircle, Users, Share2, Shield, Zap, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              ChatFlow
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button className="bg-gradient-primary hover:opacity-90 transition-smooth">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Connect with{' '}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Everyone
            </span>
            {' '}You Love
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            The most beautiful way to chat, share stories, and stay connected with friends and family.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow px-8 py-6 text-lg"
              >
                Start Chatting Free
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-border/50 hover:bg-card/50 transition-smooth px-8 py-6 text-lg"
            >
              Watch Demo
            </Button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="glass-card rounded-3xl p-8 mx-auto max-w-4xl">
            <div className="bg-gradient-secondary rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="h-20 w-20 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">Beautiful Chat Interface Preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need to{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Stay Connected</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From instant messaging to story sharing, we've got all the tools you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Instant Messaging</h3>
            <p className="text-muted-foreground leading-relaxed">
              Lightning-fast messaging with read receipts, typing indicators, and emoji reactions.
            </p>
          </Card>

          <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
              <Share2 className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Stories & Updates</h3>
            <p className="text-muted-foreground leading-relaxed">
              Share your moments with stories that disappear after 24 hours. Keep friends updated on your life.
            </p>
          </Card>

          <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Smart Friend Search</h3>
            <p className="text-muted-foreground leading-relaxed">
              Find and connect with friends easily. See who's online and start conversations instantly.
            </p>
          </Card>

          <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">File Sharing</h3>
            <p className="text-muted-foreground leading-relaxed">
              Share photos, documents, and stickers seamlessly. Support for all file types.
            </p>
          </Card>

          <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Privacy First</h3>
            <p className="text-muted-foreground leading-relaxed">
              End-to-end encryption ensures your conversations stay private and secure.
            </p>
          </Card>

          <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Beautiful Design</h3>
            <p className="text-muted-foreground leading-relaxed">
              Crafted with love. A beautiful, intuitive interface that makes chatting a joy.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="glass-card rounded-3xl p-12 text-center bg-gradient-primary/5">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Connecting?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already enjoying beautiful conversations.
          </p>
          <Link to="/register">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow px-12 py-6 text-lg"
            >
              Get Started Now - It's Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t border-border/50">
        <div className="text-center text-muted-foreground">
          <p>&copy; 2024 ChatFlow. Made with ❤️ for better connections.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;