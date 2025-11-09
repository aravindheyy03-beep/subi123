import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Brain, ArrowLeft, Upload, Plus, X, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AuthService from "@/lib/auth-service";
import MemoryService from "@/lib/memory-service";

const CreateMemory = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [brightness, setBrightness] = useState([80]);
  const [websites, setWebsites] = useState<string[]>(["youtube.com", "github.com", "chatgpt.com"]);
  const [newWebsite, setNewWebsite] = useState("");
  const [wallpaper, setWallpaper] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get current user
  const currentUser = AuthService.getCurrentUser();

  const handleAddWebsite = () => {
    if (newWebsite.trim()) {
      setWebsites([...websites, newWebsite.trim()]);
      setNewWebsite("");
    }
  };

  const handleRemoveWebsite = (index: number) => {
    setWebsites(websites.filter((_, i) => i !== index));
  };

  const handleWallpaperChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setWallpaper(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      toast({
        title: "Authentication required",
        description: "Please log in to create a memory",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Save memory using the memory service
      const memoryData = {
        title: title || "Untitled Memory",
        content: content || "No content",
        context: {
          brightness: brightness[0],
          websites: websites,
          wallpaper: wallpaper ? wallpaper.name : undefined
        }
      };
      
      MemoryService.saveMemory(memoryData, currentUser.id);
      
      toast({
        title: "Memory captured!",
        description: "Your moment has been saved with full context.",
      });
      
      navigate("/dashboard");
    } catch (error) {
      console.error("Error saving memory:", error);
      toast({
        title: "Error",
        description: "Failed to save memory. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => navigate("/dashboard")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold">Create Memory</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card className="p-6 shadow-medium">
            <h2 className="text-lg font-semibold mb-4">Your Thoughts</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="What's this moment about?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Capture your thoughts, feelings, or observations..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  required
                />
              </div>
            </div>
          </Card>

          {/* Context Capture */}
          <Card className="p-6 shadow-medium">
            <h2 className="text-lg font-semibold mb-4">Moment Context</h2>
            <div className="space-y-6">
              {/* Wallpaper */}
              <div>
                <Label htmlFor="wallpaper">Wallpaper (Optional)</Label>
                <div className="mt-2">
                  <label
                    htmlFor="wallpaper"
                    className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                  >
                    {wallpaper ? (
                      <div className="text-center">
                        <p className="text-sm text-foreground">{wallpaper.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">Click to change</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Upload your current wallpaper
                        </p>
                      </div>
                    )}
                  </label>
                  <input
                    id="wallpaper"
                    type="file"
                    accept="image/*"
                    onChange={handleWallpaperChange}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Websites */}
              <div>
                <Label>Open Websites</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a website (e.g., github.com)"
                      value={newWebsite}
                      onChange={(e) => setNewWebsite(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddWebsite())}
                    />
                    <Button type="button" onClick={handleAddWebsite}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {websites.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {websites.map((site, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                        >
                          {site}
                          <button
                            type="button"
                            onClick={() => handleRemoveWebsite(index)}
                            className="hover:text-destructive transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Brightness */}
              <div>
                <Label htmlFor="brightness">Screen Brightness: {brightness[0]}%</Label>
                <Slider
                  id="brightness"
                  value={brightness}
                  onValueChange={setBrightness}
                  max={100}
                  step={5}
                  className="mt-2"
                />
              </div>
            </div>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/dashboard")}
              className="flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="hero" 
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Memory"}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              className="flex-1"
              onClick={() => navigate("/moment")}
              disabled={isSubmitting}
            >
              <Camera className="w-4 h-4 mr-2" />
              Share as Moment
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateMemory;