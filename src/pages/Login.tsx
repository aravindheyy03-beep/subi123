import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Brain } from "lucide-react";
import AuthService, { LoginCredentials } from "@/lib/auth-service";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  
  // Get redirect path from location state or default to dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const credentials: LoginCredentials = { email, password };
      const result = await AuthService.login(credentials);
      
      if (result) {
        // Set authentication token
        AuthService.setAuthToken(result.token);
        
        toast({
          title: "Welcome back!",
          description: `Successfully signed in as ${result.user.name}.`,
        });
        
        // Redirect based on user role
        if (result.user.role === 'admin') {
          navigate("/admin", { replace: true });
        } else {
          navigate(from, { replace: true });
        }
      } else {
        toast({
          title: "Login failed",
          description: "Invalid email or password. Please use password '12345678'.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred during login",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/30 to-background p-4">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 border-b bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => navigate("/")}>
                <Brain className="w-4 h-4 mr-2" />
                Home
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

      <Card className="w-full max-w-md p-8 shadow-large mt-16">
        <div className="flex items-center justify-center mb-8">
          <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="ml-3 text-2xl font-bold">Memory Store</h1>
        </div>
        
        <form onSubmit={handleSignIn} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
        
        <div className="mt-4 text-center">
          <Button 
            variant="link" 
            onClick={() => navigate("/auth")}
          >
            Don't have an account? Sign up
          </Button>
        </div>
        
        {/* Admin login hint for demo purposes */}
        <div className="mt-6 p-4 bg-secondary/50 rounded-lg text-sm">
          <p className="font-medium mb-2">Demo Credentials:</p>
          <p>User: aravindheyy@gmail.com</p>
          <p>Password: 12345678</p>
        </div>
      </Card>
    </div>
  );
};

export default Login;