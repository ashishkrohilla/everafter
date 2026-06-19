'use client';

import React, { useState, useEffect, useActionState, startTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Plus, Trash2, Image as ImageIcon, Video, AlertCircle, CheckCircle2, Link as LinkIcon, Upload } from 'lucide-react';
import Image from 'next/image';
import { getGalleryAction, addMediaAction, deleteMediaAction, MediaItem, GalleryData } from '@/app/actions/gallery';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const SERVICES_LIST = [
  'Wedding Experiences',
  'Corporate Galas',
  'Milestone Events',
  'Brand Activations',
  'College Events',
  'Concerts & Festivals'
];

export default function GalleryManagementPage() {
  const [galleryData, setGalleryData] = useState<GalleryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(SERVICES_LIST[0]);
  const [deletePending, setDeletePending] = useState<string | null>(null);

  const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    const res = await addMediaAction(prevState, formData);
    if (res.success) {
      // Refresh local data
      const data = await getGalleryAction();
      setGalleryData(data);
      // Reset form fields
      const form = document.getElementById('add-media-form') as HTMLFormElement;
      if (form) form.reset();
    }
    return res;
  }, null);

  useEffect(() => {
    getGalleryAction().then(data => {
      setGalleryData(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: string, targetType: string) => {
    setDeletePending(id);
    try {
      const res = await deleteMediaAction(id, targetType);
      if (res.success) {
        const data = await getGalleryAction();
        setGalleryData(data);
      } else {
        alert(res.error || 'Failed to delete');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred');
    } finally {
      setDeletePending(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  const generalItems = galleryData?.experiences || [];
  const serviceItems = galleryData?.services[selectedService] || [];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary">Media Galleries Management</h1>
        <p className="text-muted-foreground font-light italic">
          Upload and manage photos and videos for general public experiences and individual service portfolios.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Add Media Panel */}
        <div className="lg:col-span-1">
          <Card className="border-none shadow-sm sticky top-6">
            <CardHeader className="border-b pb-6">
              <CardTitle className="text-xl font-headline text-primary">Upload New Media</CardTitle>
              <CardDescription>Add a photo or video to your portfolios.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <form id="add-media-form" action={formAction} className="space-y-5">
                {state?.error && (
                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-xs text-destructive flex items-center gap-3">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{state.error}</span>
                  </div>
                )}
                {state?.success && (
                  <div className="p-4 rounded-xl bg-emerald/10 border border-emerald/20 text-xs text-emerald-850 flex items-center gap-3">
                    <CheckCircle2 size={16} className="shrink-0" />
                    <span>{state.message}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="targetType" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Media Target</Label>
                  <Select name="targetType" defaultValue="experiences">
                    <SelectTrigger className="h-11 bg-muted/20 border-none">
                      <SelectValue placeholder="Select target..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="experiences">General Experiences</SelectItem>
                      {SERVICES_LIST.map(service => (
                        <SelectItem key={service} value={service}>{service}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="caption" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Caption / Description</Label>
                  <Input id="caption" name="caption" required placeholder="Taj Mahal Palace Event Setup" className="h-11 bg-muted/20 border-none" />
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2">
                    <Upload size={12} /> Option A: Local File Upload
                  </Label>
                  <Input id="file" name="file" type="file" accept="image/*,video/*" className="bg-muted/20 border-none cursor-pointer file:bg-primary/10 file:border-none file:text-primary file:font-semibold file:px-3 file:py-1 file:rounded-md" />
                </div>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-border"></div>
                  <span className="flex-shrink mx-4 text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Or</span>
                  <div className="flex-grow border-t border-border"></div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="url" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2">
                    <LinkIcon size={12} /> Option B: External Media URL
                  </Label>
                  <Input id="url" name="url" placeholder="https://images.unsplash.com/... or /video-bg.mp4" className="h-11 bg-muted/20 border-none" />
                </div>

                <Button type="submit" disabled={isPending} className="w-full h-12 bg-primary hover:bg-accent text-white font-semibold mt-4 shadow-lg shadow-primary/10">
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={18} />
                      Uploading Asset...
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2" size={18} />
                      Add to Gallery
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Gallery Views Panels */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="experiences" className="space-y-6">
            <TabsList className="bg-muted/30 p-1 rounded-xl w-full grid grid-cols-2">
              <TabsTrigger value="experiences" className="rounded-lg py-2.5 font-headline">View Experiences</TabsTrigger>
              <TabsTrigger value="services" className="rounded-lg py-2.5 font-headline">Service Portfolios</TabsTrigger>
            </TabsList>

            <TabsContent value="experiences" className="space-y-6">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-headline text-primary">General "View Experiences" Gallery</CardTitle>
                  <CardDescription>These items appear when standard users click "View Experiences" on the landing page.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  {generalItems.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground italic font-light">
                      No media items found. Upload one to get started.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {generalItems.map(item => (
                        <div key={item.id} className="group relative rounded-xl overflow-hidden border bg-background flex flex-col shadow-sm hover:shadow-md transition-shadow">
                          <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                            {item.type === 'video' ? (
                              <div className="w-full h-full relative">
                                <video src={item.url} className="w-full h-full object-cover" controls />
                                <div className="absolute top-2 left-2 bg-black/60 px-2.5 py-0.5 rounded-full text-[9px] text-white flex items-center gap-1">
                                  <Video size={10} /> Video
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-full relative">
                                <Image src={item.url} alt={item.caption} fill className="object-cover" />
                                <div className="absolute top-2 left-2 bg-black/60 px-2.5 py-0.5 rounded-full text-[9px] text-white flex items-center gap-1">
                                  <ImageIcon size={10} /> Photo
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="p-4 flex-grow flex flex-col justify-between">
                            <p className="text-xs font-light text-muted-foreground leading-relaxed italic">
                              "{item.caption}"
                            </p>
                            <div className="mt-4 pt-3 border-t flex items-center justify-between">
                              <span className="text-[9px] text-muted-foreground font-mono">
                                {new Date(item.created_at).toLocaleDateString()}
                              </span>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    disabled={deletePending === item.id}
                                    className="text-destructive hover:bg-destructive/10 h-8 px-2.5"
                                  >
                                    {deletePending === item.id ? (
                                      <Loader2 className="animate-spin" size={14} />
                                    ) : (
                                      <>
                                        <Trash2 size={14} className="mr-1" /> Delete
                                      </>
                                    )}
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="text-left">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete this media item from the gallery.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(item.id, 'experiences')} className="bg-destructive hover:bg-destructive/90 text-white">
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="services" className="space-y-6">
              <Card className="border-none shadow-sm">
                <CardHeader className="border-b pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-headline text-primary">Service Portfolios Gallery</CardTitle>
                    <CardDescription>Manage past events images and videos for a specific service category.</CardDescription>
                  </div>
                  <div className="min-w-[200px]">
                    <Select value={selectedService} onValueChange={setSelectedService}>
                      <SelectTrigger className="h-10 bg-muted/20 border-none">
                        <SelectValue placeholder="Select Service..." />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES_LIST.map(service => (
                          <SelectItem key={service} value={service}>{service}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="mb-4 inline-block bg-primary/10 text-primary text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full">
                    Category: {selectedService}
                  </div>

                  {serviceItems.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground italic font-light">
                      No media items found for {selectedService}. Upload one to get started.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {serviceItems.map(item => (
                        <div key={item.id} className="group relative rounded-xl overflow-hidden border bg-background flex flex-col shadow-sm hover:shadow-md transition-shadow">
                          <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                            {item.type === 'video' ? (
                              <div className="w-full h-full relative">
                                <video src={item.url} className="w-full h-full object-cover" controls />
                                <div className="absolute top-2 left-2 bg-black/60 px-2.5 py-0.5 rounded-full text-[9px] text-white flex items-center gap-1">
                                  <Video size={10} /> Video
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-full relative">
                                <Image src={item.url} alt={item.caption} fill className="object-cover" />
                                <div className="absolute top-2 left-2 bg-black/60 px-2.5 py-0.5 rounded-full text-[9px] text-white flex items-center gap-1">
                                  <ImageIcon size={10} /> Photo
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="p-4 flex-grow flex flex-col justify-between">
                            <p className="text-xs font-light text-muted-foreground leading-relaxed italic">
                              "{item.caption}"
                            </p>
                            <div className="mt-4 pt-3 border-t flex items-center justify-between">
                              <span className="text-[9px] text-muted-foreground font-mono">
                                {new Date(item.created_at).toLocaleDateString()}
                              </span>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    disabled={deletePending === item.id}
                                    className="text-destructive hover:bg-destructive/10 h-8 px-2.5"
                                  >
                                    {deletePending === item.id ? (
                                      <Loader2 className="animate-spin" size={14} />
                                    ) : (
                                      <>
                                        <Trash2 size={14} className="mr-1" /> Delete
                                      </>
                                    )}
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="text-left">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete this media item from the gallery.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(item.id, selectedService)} className="bg-destructive hover:bg-destructive/90 text-white">
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
