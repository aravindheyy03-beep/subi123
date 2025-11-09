import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Camera, Heart, MessageCircle, Plus, Users } from "lucide-react";

interface CommunityMoment {
  id: string;
  username: string;
  title: string;
  content: string;
  imageUrl?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  tags: string[];
  websites?: string[];
  brightness?: string;
}

const Community = () => {
  const navigate = useNavigate();
  const [moments] = useState<CommunityMoment[]>([
    {
      id: "1",
      username: "AlexJohnson",
      title: "Beautiful Sunset",
      content: "Just witnessed the most amazing sunset at the beach today. The colors were absolutely breathtaking!",
      imageUrl: "",
      timestamp: new Date(Date.now() - 3600000),
      likes: 24,
      comments: 5,
      tags: ["nature", "sunset", "beach"],
      websites: ["youtube.com", "instagram.com"],
      brightness: "75%"
    },
    {
      id: "2",
      username: "SamWriter",
      title: "Coffee & Code",
      content: "Starting my day with a perfect cup of coffee and some productive coding session. Love these quiet mornings!",
      imageUrl: "",
      timestamp: new Date(Date.now() - 86400000),
      likes: 18,
      comments: 3,
      tags: ["coding", "coffee", "morning"],
      websites: ["github.com", "stackoverflow.com"],
      brightness: "80%"
    },
    {
      id: "3",
      username: "TravelBug",
      title: "Mountain Adventure",
      content: "Hiking in the mountains today was incredible. The view from the top was worth every step!",
      imageUrl: "",
      timestamp: new Date(Date.now() - 172800000),
      likes: 42,
      comments: 8,
      tags: ["travel", "mountains", "hiking"],
      websites: ["maps.google.com", "weather.com"],
      brightness: "90%"
    }
  ]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold">Community Moments</h1>
              </div>
            </div>
            <Button variant="hero" onClick={() => navigate("/moment")}>
              <Plus className="w-4 h-4 mr-2" />
              Share Moment
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Moments</p>
                <p className="text-3xl font-bold">128</p>
              </div>
              <Camera className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Users</p>
                <p className="text-3xl font-bold">42</p>
              </div>
              <Users className="w-8 h-8 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-accent shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-accent-foreground/80 mb-1">Today's Posts</p>
                <p className="text-3xl font-bold text-accent-foreground">7</p>
              </div>
              <Heart className="w-8 h-8 text-accent-foreground opacity-70" />
            </div>
          </Card>
        </div>

        {/* Moments Feed */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Latest Moments</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Popular</Button>
              <Button variant="outline" size="sm">Recent</Button>
            </div>
          </div>

          {moments.length === 0 ? (
            <Card className="p-12 text-center">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No moments yet</h3>
              <p className="text-muted-foreground mb-6">
                Be the first to share a moment with the community!
              </p>
              <Button variant="hero" onClick={() => navigate("/moment")}>
                Share Your First Moment
              </Button>
            </Card>
          ) : (
            <div className="space-y-6">
              {moments.map((moment) => (
                <Card key={moment.id} className="p-6 hover:shadow-medium transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold">
                      {moment.username.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{moment.username}</h3>
                        <span className="text-muted-foreground text-sm">
                          • {moment.timestamp.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric"
                          })}
                        </span>
                      </div>
                      
                      <h4 className="text-lg font-semibold mb-2">{moment.title}</h4>
                      <p className="text-muted-foreground mb-4">{moment.content}</p>
                      
                      {moment.imageUrl && (
                        <div className="rounded-lg overflow-hidden mb-4 max-h-64">
                          <img 
                            src={moment.imageUrl} 
                            alt={moment.title} 
                            className="w-full object-cover"
                          />
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {moment.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Context Information */}
                      <div className="mb-4">
                        {moment.brightness && (
                          <div className="text-sm text-muted-foreground mb-1">
                            <span className="font-medium">Brightness:</span> {moment.brightness}
                          </div>
                        )}
                        {moment.websites && moment.websites.length > 0 && (
                          <div className="text-sm text-muted-foreground">
                            <span className="font-medium">Websites:</span> {moment.websites.join(", ")}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-6 pt-4 border-t">
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                          <Heart className="w-4 h-4" />
                          <span>{moment.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span>{moment.comments}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Community;