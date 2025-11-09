import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateMemory from "./pages/CreateMemory";
import MomentCapture from "./pages/MomentCapture";
import Community from "./pages/Community";
import AIAssistant from "./pages/AIAssistant";
import DevelopmentJourney from "./pages/DevelopmentJourney";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute requiredRole="user">
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/create" 
            element={
              <ProtectedRoute requiredRole="user">
                <CreateMemory />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/moment" 
            element={
              <ProtectedRoute requiredRole="user">
                <MomentCapture />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/community" 
            element={
              <ProtectedRoute requiredRole="user">
                <Community />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/ai-assistant" 
            element={
              <ProtectedRoute requiredRole="user">
                <AIAssistant />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/development-journey" 
            element={
              <ProtectedRoute requiredRole="user">
                <DevelopmentJourney />
              </ProtectedRoute>
            } 
          />
          {/* Redirect to dashboard if already authenticated and trying to access auth pages */}
          <Route 
            path="/auth" 
            element={
              localStorage.getItem("isAuthenticated") === "true" 
                ? <Navigate to="/dashboard" replace /> 
                : <Auth />
            } 
          />
          <Route 
            path="/login" 
            element={
              localStorage.getItem("isAuthenticated") === "true" 
                ? <Navigate to="/dashboard" replace /> 
                : <Login />
            } 
          />
          <Route 
            path="/register" 
            element={
              localStorage.getItem("isAuthenticated") === "true" 
                ? <Navigate to="/dashboard" replace /> 
                : <Register />
            } 
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
