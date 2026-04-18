
"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Calendar, Clock, MapPin, Loader2, ChevronRight } from "lucide-react";
import { generateCustomItinerary, type GenerateCustomItineraryOutput } from "@/ai/flows/generate-custom-itinerary";
import { cn } from "@/lib/utils";

const INTEREST_OPTIONS = ["Palaces", "Museums", "Gardens", "Shopping", "Spiritual", "Wildlife", "History", "Local Food"];

export default function ItineraryPage() {
  const [preferences, setPreferences] = useState("");
  const [timeAvailability, setTimeAvailability] = useState("2 days");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateCustomItineraryOutput | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await generateCustomItinerary({
        preferences,
        timeAvailability,
        interests: selectedInterests,
      });
      setResult(output);
    } catch (error) {
      console.error("Failed to generate itinerary:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 md:pb-10 bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-4 uppercase tracking-widest">
              <Sparkles className="h-4 w-4" />
              AI Powered
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Royal Itinerary Assistant</h1>
            <p className="text-muted-foreground text-lg">
              Let our AI guide create a personalized tour of Mysore just for you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Input Form */}
            <Card className="lg:col-span-2 border-primary/10 bg-card h-fit">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Plan Your Trip</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerate} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="availability" className="text-primary font-bold">How much time do you have?</Label>
                    <Input 
                      id="availability"
                      placeholder="e.g., 2 days, 4 hours"
                      value={timeAvailability}
                      onChange={(e) => setTimeAvailability(e.target.value)}
                      className="bg-background border-primary/20 rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary font-bold">What are your interests?</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {INTEREST_OPTIONS.map((interest) => (
                        <div key={interest} className="flex items-center space-x-2">
                          <Checkbox 
                            id={interest} 
                            checked={selectedInterests.includes(interest)}
                            onCheckedChange={() => toggleInterest(interest)}
                            className="border-primary data-[state=checked]:bg-primary"
                          />
                          <label htmlFor={interest} className="text-sm font-medium leading-none cursor-pointer">
                            {interest}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferences" className="text-primary font-bold">Specific Preferences</Label>
                    <textarea 
                      id="preferences"
                      rows={3}
                      placeholder="e.g., historical sites, nature, food"
                      className="w-full bg-background border border-primary/20 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      value={preferences}
                      onChange={(e) => setPreferences(e.target.value)}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-background hover:bg-primary/90 font-bold h-12 rounded-xl"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate My Itinerary"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="lg:col-span-3">
              {result ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                  <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8">
                    <h2 className="text-2xl font-headline font-bold text-primary mb-4 flex items-center gap-2">
                      <Sparkles className="h-6 w-6" />
                      Trip Summary
                    </h2>
                    <p className="text-foreground/90 leading-relaxed italic">
                      "{result.summary}"
                    </p>
                  </div>

                  <div className="space-y-6">
                    {result.itinerary.map((day) => (
                      <div key={day.day} className="relative pl-8 border-l border-primary/30 space-y-6">
                        <div className="absolute left-[-13px] top-0 h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                          <span className="text-background text-[10px] font-black">{day.day}</span>
                        </div>
                        <h3 className="text-2xl font-headline font-bold text-primary">Day {day.day}</h3>
                        
                        <div className="space-y-4">
                          {day.activities.map((activity, idx) => (
                            <Card key={idx} className="border-primary/5 bg-card hover:border-primary/20 transition-all overflow-hidden group">
                              <CardContent className="p-0">
                                <div className="flex flex-col md:flex-row">
                                  <div className="bg-primary/10 p-4 md:w-32 flex flex-col items-center justify-center shrink-0 border-r border-primary/5">
                                    <Clock className="h-5 w-5 text-primary mb-1" />
                                    <span className="text-xs font-bold text-primary">{activity.time}</span>
                                  </div>
                                  <div className="p-6">
                                    <h4 className="text-xl font-headline font-bold text-primary mb-2 group-hover:translate-x-1 transition-transform">
                                      {activity.name}
                                    </h4>
                                    <p className="text-sm text-muted-foreground mb-3">{activity.description}</p>
                                    <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                      <div className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        Duration: {activity.duration}
                                      </div>
                                      {activity.notes && (
                                        <div className="text-primary italic font-medium capitalize">
                                          Note: {activity.notes}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-card/30 rounded-3xl border border-dashed border-primary/20">
                  <Sparkles className="h-16 w-16 text-primary/20 mb-6" />
                  <h3 className="text-2xl font-headline font-bold text-primary/40 mb-2">No Plan Yet</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Fill out the form to the left and our AI will craft the perfect Mysore journey for you.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
