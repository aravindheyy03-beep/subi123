import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Clock, Sparkles, TrendingUp, Shield, Zap, LogIn, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-memory.jpg";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => navigate('/login')}>
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Button>
              <Button variant="ghost" onClick={() => navigate('/register')}>
                <UserPlus className="w-4 h-4 mr-2" />
                Sign Up
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold">Memory Store</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Remember Every
                <span className="bg-gradient-hero bg-clip-text text-transparent"> Moment</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Capture your thoughts with rich context. Relive memories with precision. 
                Grow with AI-powered insights into your habits and patterns.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => navigate('/auth')}
                >
                  Get Started Free
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                >
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero opacity-20 blur-3xl"></div>
              <img 
                src={heroImage} 
                alt="Memory workspace with journal and productivity dashboard"
                className="rounded-2xl shadow-large relative z-10 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powered by Context</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every note captures not just your thoughts, but the complete moment—
              from your workspace to your mindset
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-large transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Moment Capture</h3>
              <p className="text-muted-foreground">
                Save your environment: wallpaper, open websites, screen brightness, 
                and system state alongside your notes
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-large transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Insights</h3>
              <p className="text-muted-foreground">
                Get personalized analysis of your patterns, habits, and progress. 
                Receive actionable suggestions for self-improvement through our AI assistant.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-large transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Memory Replay</h3>
              <p className="text-muted-foreground">
                Instantly recreate any moment. See exactly what you saw, 
                understand what you were doing before and after
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-large transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Growth Tracking</h3>
              <p className="text-muted-foreground">
                Compare past and present behaviors. Identify positive changes 
                and areas for improvement over time
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-large transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Privacy First</h3>
              <p className="text-muted-foreground">
                You control what gets saved and shared. Cloud backup with 
                complete data ownership and privacy
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card border-0 shadow-medium hover:shadow-large transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Timeline Flow</h3>
              <p className="text-muted-foreground">
                Visualize your day with interactive flow charts. 
                See patterns in your workflow and decision-making
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center bg-gradient-hero border-0 shadow-large">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Start Your Journey Today
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands who are transforming their self-awareness and productivity 
              through intelligent memory capture
            </p>
            <Button 
              variant="accent" 
              size="lg"
              onClick={() => navigate('/auth')}
            >
              Create Free Account
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground">
              © 2025 Memory Store. Capture moments, grow daily.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Support
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // For demo purposes, we'll just log to console since this page requires authentication
                  console.log("Development Journey page requires authentication");
                  alert("The Development Journey page is accessible after logging in.");
                }}
              >
                Dev Journey
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;