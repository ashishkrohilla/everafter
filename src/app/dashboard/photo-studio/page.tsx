'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Sparkles, Loader2, Wand2, Eraser, Upload, Download, RotateCcw } from 'lucide-react';
import Image from 'next/image';
import { enhancePhoto } from '@/ai/flows/ai-photo-enhancement-flow';
import { removeImageBackground } from '@/ai/flows/ai-background-removal-flow';
import { useToast } from '@/hooks/use-toast';

export default function AIPhotoStudio() {
  const [loading, setLoading] = useState(false);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setProcessedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (action: 'enhance' | 'removeBg') => {
    if (!originalImage) return;
    setLoading(true);
    try {
      let result;
      if (action === 'enhance') {
        result = await enhancePhoto({ photoDataUri: originalImage });
        setProcessedImage(result.enhancedPhotoDataUri);
      } else {
        result = await removeImageBackground({ photoDataUri: originalImage });
        setProcessedImage(result.processedImageDataUri);
      }
      toast({
        title: "Magic Complete!",
        description: `Successfully ${action === 'enhance' ? 'enhanced' : 'removed background from'} your photo.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Process Failed",
        description: "AI service encountered an error. Please try again with a smaller image.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-headline font-bold text-primary flex items-center justify-center gap-3">
          <Wand2 className="text-primary" />
          Luxury AI Photo Studio
        </h1>
        <p className="text-muted-foreground font-light italic">
          Enterprise-grade asset refinement powered by high-fidelity AI models.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Source Side */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden min-h-[500px] flex flex-col">
            <CardHeader className="bg-muted/10">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-headline">Source Asset</CardTitle>
                  <CardDescription>Upload your raw event capture.</CardDescription>
                </div>
                {originalImage && (
                  <Button variant="ghost" size="sm" onClick={() => {setOriginalImage(null); setProcessedImage(null);}} className="text-muted-foreground gap-2">
                    <RotateCcw size={14} /> Reset
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center p-0 relative">
              {originalImage ? (
                <div className="relative w-full h-full min-h-[400px]">
                  <Image src={originalImage} alt="Original" fill className="object-contain" />
                </div>
              ) : (
                <label className="w-full h-full flex flex-col items-center justify-center p-12 cursor-pointer hover:bg-muted/10 transition-colors group">
                  <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground group-hover:scale-110 transition-transform">
                    <Upload size={32} />
                  </div>
                  <div className="mt-4 text-center space-y-2">
                    <p className="text-sm font-semibold text-primary uppercase tracking-widest">Select Image Asset</p>
                    <p className="text-xs text-muted-foreground font-light">JPG, PNG or WebP up to 10MB</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              )}
            </CardContent>
            {originalImage && (
              <div className="p-6 border-t bg-muted/5 grid grid-cols-2 gap-4">
                <Button 
                  disabled={loading} 
                  onClick={() => processImage('enhance')}
                  className="bg-primary hover:bg-accent text-white h-12 gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                  AI Enhance
                </Button>
                <Button 
                  disabled={loading} 
                  variant="outline"
                  onClick={() => processImage('removeBg')}
                  className="h-12 gap-2 border-primary text-primary"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Eraser size={18} />}
                  Remove Bg
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Output Side */}
        <div className="space-y-6">
          <Card className="border-none shadow-xl overflow-hidden min-h-[500px] flex flex-col relative">
            <CardHeader className="bg-primary/5">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-headline text-primary">Refined Output</CardTitle>
                  <CardDescription>Enterprise quality visual refinement.</CardDescription>
                </div>
                {processedImage && (
                  <Button variant="ghost" size="sm" asChild className="text-primary gap-2">
                    <a href={processedImage} download="everafter-refined.png">
                      <Download size={14} /> Download
                    </a>
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center p-0 relative overflow-hidden">
              {processedImage ? (
                <div className="relative w-full h-full min-h-[400px] animate-in zoom-in-95 duration-700">
                  <Image src={processedImage} alt="Processed" fill className="object-contain" />
                </div>
              ) : (
                <div className="text-center p-12 space-y-4">
                  {loading ? (
                    <div className="space-y-6 flex flex-col items-center">
                      <div className="relative">
                        <Wand2 size={48} className="text-primary animate-bounce" />
                        <Sparkles size={24} className="text-primary absolute -top-4 -right-4 animate-pulse" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xl font-headline italic">Applying Algorithmic Magic...</h3>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Refining Pixels</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 opacity-40">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-muted mx-auto" />
                      <p className="text-sm font-light italic">Refined preview will appear here</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
            {processedImage && (
              <div className="absolute bottom-4 right-4 z-20">
                <div className="px-3 py-1 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  AI Generated
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
