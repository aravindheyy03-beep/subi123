import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Brain } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthService, { LoginCredentials } from "@/lib/auth-service";

// Zod schemas for validation
const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const signUpSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignInFormValues = z.infer<typeof signInSchema>;
type SignUpFormValues = z.infer<typeof signUpSchema>;

const Auth = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  
  // Get redirect path from location state or default to dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  // Sign in form setup
  const {
    register: registerSignIn,
    handleSubmit: handleSignInSubmit,
    formState: { errors: signInErrors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Sign up form setup
  const {
    register: registerSignUp,
    handleSubmit: handleSignUpSubmit,
    formState: { errors: signUpErrors },
    watch: watchSignUp,
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Watch password fields for validation
  const signUpPassword = watchSignUp("password");

  // Sign up handler
  const onSignUp = async (data: SignUpFormValues) => {
    setLoading(true);
    
    try {
      // For demo purposes, we'll just redirect to dashboard after signup
      // In a real app, you would create the user account
      
      // Check if password is "12345678"
      if (data.password !== "12345678") {
        toast({
          title: "Signup failed",
          description: "For demo purposes, please use password '12345678'",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }
      
      toast({
        title: "Account created!",
        description: "Welcome to Memory Store. Redirecting to dashboard...",
      });
      
      // Set a demo token for the new user (regular user role)
      const demoToken = btoa(JSON.stringify({ 
        id: 'new-user-' + Date.now(), 
        email: data.email, 
        role: 'user',
        exp: Date.now() + 3600000 // 1 hour expiration
      }));
      
      AuthService.setAuthToken(demoToken);
      setLoading(false);
      navigate(from, { replace: true });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create account. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  // Sign in handler
  const onSignIn = async (data: SignInFormValues) => {
    setLoading(true);
    
    try {
      // Enforce password requirement
      if (data.password !== "12345678") {
        toast({
          title: "Login failed",
          description: "For demo purposes, please use password '12345678'",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }
      
      const credentials: LoginCredentials = { email: data.email, password: data.password };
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

        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="signin">
            <form onSubmit={handleSignInSubmit(onSignIn)} className="space-y-4">
              <div className="space-y-2">
                <div className="space-y-1">
                  <label htmlFor="signin-email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="you@example.com"
                    {...registerSignIn("email")}
                  />
                  {signInErrors.email && (
                    <p className="text-sm text-destructive">{signInErrors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="space-y-1">
                  <label htmlFor="signin-password" className="text-sm font-medium">
                    Password
                  </label>
                  <input
                    id="signin-password"
                    type="password"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="••••••••"
                    {...registerSignIn("password")}
                  />
                  {signInErrors.password && (
                    <p className="text-sm text-destructive">{signInErrors.password.message}</p>
                  )}
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignUpSubmit(onSignUp)} className="space-y-4">
              <div className="space-y-2">
                <div className="space-y-1">
                  <label htmlFor="signup-email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="you@example.com"
                    {...registerSignUp("email")}
                  />
                  {signUpErrors.email && (
                    <p className="text-sm text-destructive">{signUpErrors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="space-y-1">
                  <label htmlFor="signup-password" className="text-sm font-medium">
                    Password
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="••••••••"
                    {...registerSignUp("password")}
                  />
                  {signUpErrors.password && (
                    <p className="text-sm text-destructive">{signUpErrors.password.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="space-y-1">
                  <label htmlFor="signup-confirm-password" className="text-sm font-medium">
                    Confirm Password
                  </label>
                  <input
                    id="signup-confirm-password"
                    type="password"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="••••••••"
                    {...registerSignUp("confirmPassword")}
                  />
                  {signUpErrors.confirmPassword && (
                    <p className="text-sm text-destructive">{signUpErrors.confirmPassword.message}</p>
                  )}
                </div>
              </div>
              <Button type="submit" className="w-full" variant="hero" disabled={loading}>
                {loading ? "Creating account..." : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="mt-6 text-center">
          <Button 
            variant="link" 
            onClick={() => navigate("/")}
          >
            Back to home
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

export default Auth;