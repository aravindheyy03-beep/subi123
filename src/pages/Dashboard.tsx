import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Plus, Clock, TrendingUp, LogOut, Users, Camera, Heart, MessageCircle, Sparkles, Play, Shield } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthService from "@/lib/auth-service";
import MemoryService, { Memory } from "@/lib/memory-service";

interface Moment {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  tags: string[];
}

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  
  // Get moments from localStorage
  const [communityMoments, setCommunityMoments] = useState<Moment[]>(() => {
    try {
      const savedMoments = localStorage.getItem('moments');
      return savedMoments ? JSON.parse(savedMoments) : [];
    } catch (error) {
      console.error("Error loading moments:", error);
      return [];
    }
  });
  
  // Update moments when localStorage changes
  useEffect(() => {
    // Check current user
    const user = AuthService.getCurrentUser();
    setCurrentUser(user);
    
    // Load memories for the current user
    if (user) {
      const userMemories = MemoryService.getUserMemories(user.id);
      setMemories(userMemories);
    }
    
    const handleStorageChange = () => {
      try {
        const savedMoments = localStorage.getItem('moments');
        const moments = savedMoments ? JSON.parse(savedMoments) : [];
        setCommunityMoments(moments);
      } catch (error) {
        console.error("Error loading moments:", error);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    // Redirect to auth page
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
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">Memory Store</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => navigate("/community")}>
                <Users className="w-4 h-4 mr-2" />
                Community
              </Button>
              {currentUser?.role === 'admin' && (
                <Button variant="outline" onClick={() => navigate("/admin")}>
                  <Shield className="w-4 h-4 mr-2" />
                  Admin Panel
                </Button>
              )}
              <Button variant="outline" onClick={() => navigate("/ai-assistant")}>
                <Sparkles className="w-4 h-4 mr-2" />
                AI Assistant
              </Button>
              <Button variant="ghost" onClick={() => navigate("/moment")}>
                <Camera className="w-4 h-4 mr-2" />
                Post Moment
              </Button>
              <Button variant="outline" onClick={() => navigate("/development-journey")}>
                <Play className="w-4 h-4 mr-2" />
                Journey
              </Button>
              <Button variant="hero" onClick={() => navigate("/create")}>
                <Plus className="w-4 h-4 mr-2" />
                New Memory
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Memories</p>
                <p className="text-3xl font-bold">{memories.length}</p>
              </div>
              <Clock className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">This Week</p>
                <p className="text-3xl font-bold">12</p>
              </div>
              <TrendingUp className="w-8 h-8 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-accent shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-accent-foreground/80 mb-1">AI Insights Ready</p>
                <p className="text-3xl font-bold text-accent-foreground">3</p>
              </div>
              <Brain className="w-8 h-8 text-accent-foreground opacity-70" />
            </div>
          </Card>
        </div>

        {/* Memory Timeline */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recent Memories</h2>
              <Button variant="outline">View All</Button>
            </div>

            {memories.length === 0 ? (
              <Card className="p-12 text-center">
                <Brain className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No memories yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start capturing your moments and build your personal timeline
                </p>
                <Button variant="hero" onClick={() => navigate("/create")}>
                  Create Your First Memory
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {[...memories].reverse().map((memory) => (
                  <Card
                    key={memory.id}
                    className="p-6 hover:shadow-medium transition-shadow cursor-pointer"
                    onClick={() => navigate(`/memory/${memory.id}`)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">{memory.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {memory.timestamp.toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Brightness</div>
                        <div className="text-lg font-semibold">{memory.context.brightness}%</div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{memory.content}</p>
                    <div className="flex flex-wrap gap-2">
                      {memory.context.websites.slice(0, 3).map((site, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full"
                        >
                          {site}
                        </span>
                      ))}
                      {memory.context.websites.length > 3 && (
                        <span className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full">
                          +{memory.context.websites.length - 3} more
                        </span>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Community Moments */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Community Moments</h2>
              <Button variant="outline" onClick={() => navigate("/community")}>
                View All
              </Button>
            </div>

            {communityMoments.length === 0 ? (
              <Card className="p-12 text-center">
                <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No community moments yet</h3>
                <p className="text-muted-foreground mb-6">
                  Be the first to share a moment with the community
                </p>
                <Button variant="hero" onClick={() => navigate("/moment")}>
                  Post Your First Moment
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {[...communityMoments].reverse().slice(0, 3).map((moment) => (
                  <Card key={moment.id} className="p-6 hover:shadow-medium transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">{moment.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {moment.timestamp.toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{moment.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{moment.comments}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{moment.content}</p>
                    {moment.imageUrl && (
                      <div className="mb-4 rounded-lg overflow-hidden">
                        <img 
                          src={moment.imageUrl} 
                          alt={moment.title} 
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}
                    {moment.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {moment.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;