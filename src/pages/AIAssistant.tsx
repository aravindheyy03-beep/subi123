import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Brain, ArrowLeft, Sparkles, FileText, Tag, Lightbulb, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { llmService } from "@/lib/llm-service";

const AIAssistant = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [taskType, setTaskType] = useState("generate");
  const [generatedTags, setGeneratedTags] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Sample memories for demonstration
  const sampleMemories = [
    "Today I worked on my personal project for 3 hours. I implemented the authentication system and connected it to the database. I feel productive but also tired.",
    "Had a great conversation with my mentor about career development. They suggested I focus on building more projects to showcase my skills.",
    "Went for a run in the morning and felt energized throughout the day. Noticed that my productivity is much higher on days when I exercise."
  ];

  // Load a sample memory
  const loadSampleMemory = (index: number) => {
    setInputText(sampleMemories[index]);
  };

  // Handle AI processing
  const handleProcess = async () => {
    if (!inputText.trim()) {
      toast({
        title: "Input required",
        description: "Please enter some text to process.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    setOutputText("");
    setGeneratedTags([]);
    setSuggestions([]);

    try {
      let result = "";
      
      switch (taskType) {
        case "generate":
          result = await llmService.generateContent(`Generate content based on this input: ${inputText}`);
          break;
        case "summarize":
          result = await llmService.summarizeMemory(inputText);
          break;
        case "analyze":
          result = await llmService.processMemory(inputText);
          // Generate tags for analysis
          const tags = await llmService.generateTags(inputText);
          setGeneratedTags(tags);
          break;
        default:
          result = await llmService.generateContent(inputText);
      }

      setOutputText(result);
      
      // Add some mock suggestions based on the task
      if (taskType === "analyze") {
        setSuggestions([
          "Create a follow-up memory about implementing these suggestions",
          "Share this insight with your mentor",
          "Set a reminder to review this in a week"
        ]);
      } else if (taskType === "summarize") {
        setSuggestions([
          "Save this summary for quick reference",
          "Create flashcards from key points",
          "Share with a friend or accountability partner"
        ]);
      } else if (taskType === "generate") {
        setSuggestions([
          "Review and edit this content for your specific needs",
          "Break down ideas into actionable steps",
          "Save the most valuable parts to your memory collection"
        ]);
      }
      
      toast({
        title: "Processing complete",
        description: "AI has finished processing your request. The response is displayed in the output section."
      });
    } catch (error) {
      console.error("AI Processing Error:", error);
      setOutputText("I apologize, but I encountered an issue while processing your request. Please try again or rephrase your input.");
      toast({
        title: "Processing failed",
        description: "Failed to process your request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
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
                <h1 className="text-xl font-bold">AI Assistant</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">AI-Powered Memory Insights</h2>
          <p className="text-muted-foreground">
            Leverage artificial intelligence to enhance your memory capturing experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Button 
            variant="outline" 
            onClick={() => loadSampleMemory(0)}
            disabled={isLoading}
          >
            <FileText className="w-4 h-4 mr-2" />
            Sample Memory 1
          </Button>
          <Button 
            variant="outline" 
            onClick={() => loadSampleMemory(1)}
            disabled={isLoading}
          >
            <FileText className="w-4 h-4 mr-2" />
            Sample Memory 2
          </Button>
          <Button 
            variant="outline" 
            onClick={() => loadSampleMemory(2)}
            disabled={isLoading}
          >
            <FileText className="w-4 h-4 mr-2" />
            Sample Memory 3
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-6 shadow-medium">
            <div className="space-y-4">
              <div>
                <Label htmlFor="taskType">Task Type</Label>
                <Select value={taskType} onValueChange={setTaskType} disabled={isLoading}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select task type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="generate">
                      <div className="flex items-center">
                        <Sparkles className="w-4 h-4 mr-2" />
                        Content Generation
                      </div>
                    </SelectItem>
                    <SelectItem value="summarize">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-2" />
                        Summarization
                      </div>
                    </SelectItem>
                    <SelectItem value="analyze">
                      <div className="flex items-center">
                        <Lightbulb className="w-4 h-4 mr-2" />
                        Memory Analysis
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="inputText">Your Memory</Label>
                <Textarea
                  id="inputText"
                  placeholder="Enter your memory content here... For example: Today I worked on my project for 3 hours and made significant progress on the authentication feature. I felt productive but also noticed I work better with short breaks."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  rows={8}
                  disabled={isLoading}
                  className="mt-2"
                />
              </div>

              <Button 
                onClick={handleProcess} 
                disabled={isLoading || !inputText.trim()}
                className="w-full"
                variant="hero"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Process with AI
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Output Section */}
          <Card className="p-6 shadow-medium">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="outputText">AI Response</Label>
                  {outputText && (
                    <Badge variant="secondary">
                      {taskType === "generate" && "Generated"}
                      {taskType === "summarize" && "Summary"}
                      {taskType === "analyze" && "Analysis"}
                    </Badge>
                  )}
                </div>
                <Textarea
                  id="outputText"
                  placeholder="Your AI-generated response will appear here after processing. This may include summaries, analysis, or generated content based on your input and selected task type."
                  value={outputText}
                  readOnly
                  rows={8}
                  className="mt-2 bg-muted"
                />
              </div>

              {generatedTags.length > 0 && (
                <div>
                  <Label>Generated Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {generatedTags.map((tag, index) => (
                      <Badge key={index} variant="default">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {suggestions.length > 0 && (
                <div>
                  <Label>Suggestions</Label>
                  <div className="space-y-2 mt-2">
                    {suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start p-3 bg-accent/10 rounded-lg">
                        <MessageSquare className="w-4 h-4 mt-0.5 mr-2 text-accent flex-shrink-0" />
                        <span className="text-sm">{suggestion}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {outputText && (
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigator.clipboard.writeText(outputText)}
                  >
                    Copy to Clipboard
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setInputText(outputText);
                      setOutputText("");
                    }}
                  >
                    Use as Input
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Features Section */}
        <Card className="p-6 mt-8 shadow-medium">
          <h3 className="text-lg font-semibold mb-4">AI Features</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center mb-2">
                <Sparkles className="w-5 h-5 text-primary mr-2" />
                <h4 className="font-medium">Content Generation</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Generate new content based on your memories, expand on ideas, or create related content.
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center mb-2">
                <FileText className="w-5 h-5 text-primary mr-2" />
                <h4 className="font-medium">Summarization</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Create concise summaries of lengthy memories for quick review and reference.
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center mb-2">
                <Lightbulb className="w-5 h-5 text-primary mr-2" />
                <h4 className="font-medium">Memory Analysis</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Get insights, patterns, and suggestions from your memories to enhance self-awareness.
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default AIAssistant;