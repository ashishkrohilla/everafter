'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Loader2, CheckCircle2, TrendingUp, IndianRupee, Info } from 'lucide-react';
import { recommendPhotoboothPackage, type RecommendPhotoboothPackageOutput } from '@/ai/flows/ai-package-recommendation';
import { useToast } from '@/hooks/use-toast';

export default function AIPackageArchitect() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendPhotoboothPackageOutput | null>(null);
  const { toast } = useToast();

  const handleRecommend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const result = await recommendPhotoboothPackage({
        eventType: formData.get('eventType') as string,
        guestCount: parseInt(formData.get('guestCount') as string),
        budget: parseFloat(formData.get('budget') as string),
      });
      setRecommendations(result);
      toast({
        title: "AI Analysis Complete",
        description: "Your personalized recommendations are ready.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Something went wrong with the AI service. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-bold text-primary flex items-center gap-3">
          <Sparkles className="text-primary animate-pulse" />
          AI Package Architect
        </h1>
        <p className="text-muted-foreground font-light italic">
          Advanced algorithmic selection for high-fidelity event experiences.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="h-1 bg-primary" />
            <CardHeader>
              <CardTitle className="text-lg font-headline">Event Parameters</CardTitle>
              <CardDescription>Enter the details for your next luxury celebration.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRecommend} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Event Type</Label>
                  <Select name="eventType" required>
                    <SelectTrigger className="h-11 bg-muted/20 border-none">
                      <SelectValue placeholder="Select event type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Wedding">Wedding Celebration</SelectItem>
                      <SelectItem value="Corporate Gala">Corporate Gala</SelectItem>
                      <SelectItem value="Brand Activation">Brand Activation</SelectItem>
                      <SelectItem value="Birthday">Milestone Birthday</SelectItem>
                      <SelectItem value="Festival">Luxury Festival</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Guest Count</Label>
                  <div className="relative">
                    <TrendingUp className="absolute left-3 top-3 text-muted-foreground" size={18} />
                    <Input name="guestCount" type="number" placeholder="Estimated attendance" required className="pl-10 h-11 bg-muted/20 border-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Budget Cap (₹)</Label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-3 text-muted-foreground" size={18} />
                    <Input name="budget" type="number" placeholder="Maximum allocation" required className="pl-10 h-11 bg-muted/20 border-none" />
                  </div>
                </div>

                <Button type="submit" disabled={loading} className="w-full h-12 bg-primary hover:bg-accent text-white gap-2 text-base font-semibold">
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Architecting Selection...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Recommendation
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-muted/30 border-none">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Info size={18} />
                <h4 className="font-bold text-xs uppercase tracking-widest">How it works</h4>
              </div>
              <p className="text-xs text-muted-foreground font-light leading-relaxed">
                Our AI analyzes over 10,000 historical event data points to balance crowd flow, engagement rates, and aesthetic synergy with your chosen budget.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3 space-y-6">
          {!recommendations && !loading && (
            <div className="h-full min-h-[400px] border-2 border-dashed border-muted rounded-2xl flex flex-col items-center justify-center text-center p-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground">
                <Sparkles size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-headline italic">Waiting for input...</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  Provide your event details on the left to see our algorithmic package Architecting.
                </p>
              </div>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center space-y-6">
              <Loader2 size={48} className="text-primary animate-spin" />
              <div className="text-center space-y-2">
                <h3 className="text-xl font-headline animate-pulse">Analyzing Synergy...</h3>
                <p className="text-sm text-muted-foreground italic font-light">Configuring optimal equipment matrices.</p>
              </div>
            </div>
          )}

          {recommendations && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">AI Architect Recommendations</h3>
              {recommendations.recommendations.map((rec, idx) => (
                <Card key={idx} className="border-none shadow-xl overflow-hidden group hover:scale-[1.01] transition-transform">
                  <div className="flex h-full">
                    <div className="w-2 bg-primary group-hover:bg-accent transition-colors" />
                    <CardContent className="p-8 flex-grow space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <h4 className="text-2xl font-headline font-bold text-primary">{rec.packageName}</h4>
                          <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Strategic Selection</p>
                        </div>
                        <div className="text-3xl font-headline font-bold text-primary">
                          <span className="text-sm align-top mr-1">₹</span>
                          {rec.priceEstimate}
                        </div>
                      </div>
                      
                      <div className="bg-muted/30 p-4 rounded-lg">
                        <p className="text-sm italic font-light text-primary">"{rec.reasoning}"</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium">Included in this configuration:</p>
                        <p className="text-sm text-muted-foreground font-light leading-relaxed">{rec.description}</p>
                      </div>

                      <Button className="w-full bg-primary hover:bg-accent text-white h-12 gap-2">
                        Select This Package <CheckCircle2 size={18} />
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              ))}
              <p className="text-[10px] text-center text-muted-foreground italic">Recommendations generated by EverAfter AI Model 2.5-Flash-Image</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
