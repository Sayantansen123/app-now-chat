import LiquidEther from "@/animation/LiquidEther";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Users, Share2, Shield, Zap, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import SplitText from "@/animation/SplitText";
import { motion } from "framer-motion";
import TextType from "@/animation/TextType";

const Landing = () => {
  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      <div
        className="fixed top-0 left-0 w-full h-screen"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: -1,
        }}
      >
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          mouseForce={30}
          cursorSize={70}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={2000}
          autoRampDuration={0.6}
        />
      </div>

      <div className="absolute w-[100%] flex-col top-0 flex justify-center z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-6">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                zFlow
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
        <span className="bg-gradient-hero bg-clip-text text-transparent"></span>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-7xl font-bold mb-6 leading-tight ">
              <SplitText
                text="Connect With Everyone"
                className="text-3xl md:text-7xl font-bold text-center  text-violet-800"
                delay={100}
                duration={0.6}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
              />{" "}
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1, // seconds
                  ease: "easeIn", // built-in Framer ease
                }}
              >
                You Love
              </motion.span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              <TextType
                text={[
                  "Slide into conversations that feel less like texting and more like hanging out — in real time, all the time.",
                  "Why just message when you can spark laughs, share vibes, and keep the convo going without missing a beat?",
                  "Less awkward silences, more 'where has this app been all my life?' kind of chats.",
                ]}
                typingSpeed={45}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
                className="text-xl md:text-2xl max-w-2xl"
              />
            </p>

            {/* Hero Image Placeholder */}
            <div className="glass-card rounded-3xl p-8 mx-auto max-w-4xl">
              <div className="bg-gradient-secondary rounded-2xl h-96 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="h-20 w-20 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground text-lg">
                    Beautiful Chat Interface Preview
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Everything You Need to{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Stay Connected
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From instant messaging to story sharing, we've got all the tools
              you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
              <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Instant Messaging</h3>
              <p className="text-muted-foreground leading-relaxed">
                Lightning-fast messaging with read receipts, typing indicators,
                and emoji reactions.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
              <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
                <Share2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Stories & Updates</h3>
              <p className="text-muted-foreground leading-relaxed">
                Share your moments with stories that disappear after 24 hours.
                Keep friends updated on your life.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
              <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">
                Smart Friend Search
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Find and connect with friends easily. See who's online and start
                conversations instantly.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
              <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">File Sharing</h3>
              <p className="text-muted-foreground leading-relaxed">
                Share photos, documents, and stickers seamlessly. Support for
                all file types.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
              <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Privacy First</h3>
              <p className="text-muted-foreground leading-relaxed">
                End-to-end encryption ensures your conversations stay private
                and secure.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:shadow-elegant transition-smooth group">
              <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Beautiful Design</h3>
              <p className="text-muted-foreground leading-relaxed">
                Crafted with love. A beautiful, intuitive interface that makes
                chatting a joy.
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
              Join thousands of users who are already enjoying beautiful
              conversations.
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
            <p>&copy; 2024 zFlow. Made with love for better connections.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Landing;
