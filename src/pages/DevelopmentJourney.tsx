import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Circle, Square, Diamond, Play, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DevelopmentJourney = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => navigate(-1)}>
                <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                Back
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                <Play className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">Development Journey</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Memory Store: Then and Now</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visualizing the evolution of our development process from initial concept to current implementation
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline connector line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-accent z-0"></div>
            
            {/* THEN - Initial State */}
            <div className="relative z-10 mb-16">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:pr-16 md:text-right">
                  <Card className="p-6 bg-gradient-card shadow-medium">
                    <h2 className="text-2xl font-bold mb-4 text-primary">Then: Initial Concept</h2>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Simple note-taking app idea</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Basic CRUD operations for notes</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Local storage only</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Single-page application</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>No user authentication</span>
                      </li>
                    </ul>
                  </Card>
                </div>
                
                <div className="md:w-1/2 flex justify-center md:justify-start">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl border-4 border-background shadow-lg">
                    1
                  </div>
                </div>
              </div>
            </div>

            {/* Milestone 1 */}
            <div className="relative z-10 mb-16">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 order-2 md:order-1 md:pl-16">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl border-4 border-background shadow-lg mx-auto md:mx-0">
                    2
                  </div>
                </div>
                
                <div className="md:w-1/2 order-1 md:order-2 md:pr-16 md:text-right">
                  <Card className="p-6 bg-gradient-card shadow-medium">
                    <h3 className="text-xl font-semibold mb-3 flex items-center justify-end">
                      <span className="mr-2">Core Foundation</span>
                      <Diamond className="w-5 h-5 text-accent" />
                    </h3>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Implemented React with Vite</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Added basic UI components</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Created initial routing</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Designed landing page</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                    </ul>
                  </Card>
                </div>
              </div>
            </div>

            {/* Milestone 2 */}
            <div className="relative z-10 mb-16">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:pr-16 md:text-right">
                  <Card className="p-6 bg-gradient-card shadow-medium">
                    <h3 className="text-xl font-semibold mb-3 flex items-center">
                      <Diamond className="w-5 h-5 text-primary mr-2" />
                      <span>User System & Authentication</span>
                    </h3>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start">
                        <Square className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Implemented login/register flows</span>
                      </li>
                      <li className="flex items-start">
                        <Square className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Added protected routes</span>
                      </li>
                      <li className="flex items-start">
                        <Square className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Created user dashboard</span>
                      </li>
                      <li className="flex items-start">
                        <Square className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Added logout functionality</span>
                      </li>
                    </ul>
                  </Card>
                </div>
                
                <div className="md:w-1/2 flex justify-center md:justify-start">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl border-4 border-background shadow-lg">
                    3
                  </div>
                </div>
              </div>
            </div>

            {/* Milestone 3 */}
            <div className="relative z-10 mb-16">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 order-2 md:order-1 md:pl-16">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl border-4 border-background shadow-lg mx-auto md:mx-0">
                    4
                  </div>
                </div>
                
                <div className="md:w-1/2 order-1 md:order-2 md:pr-16 md:text-right">
                  <Card className="p-6 bg-gradient-card shadow-medium">
                    <h3 className="text-xl font-semibold mb-3 flex items-center justify-end">
                      <span className="mr-2">Memory Creation Features</span>
                      <Diamond className="w-5 h-5 text-accent" />
                    </h3>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Developed memory creation interface</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Implemented moment capture functionality</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Added context collection (brightness, websites)</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                      <li className="flex items-start justify-end">
                        <span className="mr-2">Created memory display components</span>
                        <Square className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      </li>
                    </ul>
                  </Card>
                </div>
              </div>
            </div>

            {/* NOW - Current State */}
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:pr-16 md:text-right">
                  <Card className="p-6 bg-gradient-card shadow-medium">
                    <h2 className="text-2xl font-bold mb-4 text-accent">Now: Advanced Platform</h2>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-accent mt-0.5 mr-2 flex-shrink-0" />
                        <span>Full-featured memory management system</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-accent mt-0.5 mr-2 flex-shrink-0" />
                        <span>AI-powered insights and assistance</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-accent mt-0.5 mr-2 flex-shrink-0" />
                        <span>Social community features</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-accent mt-0.5 mr-2 flex-shrink-0" />
                        <span>Advanced data visualization</span>
                      </li>
                      <li className="flex items-start">
                        <Circle className="w-5 h-5 text-accent mt-0.5 mr-2 flex-shrink-0" />
                        <span>Secure cloud storage integration</span>
                      </li>
                    </ul>
                  </Card>
                </div>
                
                <div className="md:w-1/2 flex justify-center md:justify-start">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl border-4 border-background shadow-lg">
                    5
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Card className="p-8 bg-gradient-hero border-0 shadow-large">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">Continuous Evolution</h3>
              <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
                Our development journey continues with planned enhancements including collaborative features, 
                enhanced AI capabilities, and mobile application support.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="secondary" onClick={() => navigate("/dashboard")}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Return to Dashboard
                </Button>
                <Button variant="accent" onClick={() => navigate("/")}>
                  Visit Homepage
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DevelopmentJourney;