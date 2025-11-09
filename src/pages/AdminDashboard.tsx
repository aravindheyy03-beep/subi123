import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, LogOut, Users, Shield, Settings, BarChart3 } from "lucide-react";
import AuthService from "@/lib/auth-service";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userCount] = useState(124);
  const [memoryCount] = useState(456);
  const [activeUsers] = useState(89);
  
  useEffect(() => {
    // Get current user
    const user = AuthService.getCurrentUser();
    setCurrentUser(user);
  }, []);
  
  const handleLogout = () => {
    AuthService.logout();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                <Users className="w-4 h-4 mr-2" />
                User View
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Administration Panel</h1>
          <p className="text-muted-foreground">Manage users, content, and application settings</p>
          {currentUser && (
            <p className="text-sm text-muted-foreground mt-2">
              Logged in as: {currentUser.email} ({currentUser.role})
            </p>
          )}
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                <p className="text-3xl font-bold">{userCount}</p>
              </div>
              <Users className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Memories</p>
                <p className="text-3xl font-bold">{memoryCount}</p>
              </div>
              <Brain className="w-8 h-8 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-accent shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-accent-foreground/80 mb-1">Active Now</p>
                <p className="text-3xl font-bold text-accent-foreground">{activeUsers}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-accent-foreground opacity-70" />
            </div>
          </Card>
        </div>

        {/* Admin Sections */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">User Management</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              View, edit, and manage user accounts and permissions.
            </p>
            <Button variant="outline">Manage Users</Button>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Content Moderation</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              Review and moderate user-generated content and memories.
            </p>
            <Button variant="outline">Moderate Content</Button>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Analytics</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              View application usage statistics and user engagement metrics.
            </p>
            <Button variant="outline">View Reports</Button>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">System Settings</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              Configure application settings and manage system preferences.
            </p>
            <Button variant="outline">System Settings</Button>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;