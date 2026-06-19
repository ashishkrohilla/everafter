'use client';

import React, { useState, useEffect, useActionState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Plus, Trash2, MapPin, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getLocationsAction, addLocationAction, deleteLocationAction, LocationItem } from '@/app/actions/locations';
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

export default function AdminLocationsPage() {
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletePending, setDeletePending] = useState<string | null>(null);

  const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    const res = await addLocationAction(prevState, formData);
    if (res.success) {
      const data = await getLocationsAction();
      setLocations(data);
      const form = document.getElementById('add-location-form') as HTMLFormElement;
      if (form) form.reset();
    }
    return res;
  }, null);

  useEffect(() => {
    getLocationsAction().then(data => {
      setLocations(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: string) => {
    setDeletePending(id);
    try {
      const res = await deleteLocationAction(id);
      if (res.success) {
        const data = await getLocationsAction();
        setLocations(data);
      } else {
        alert(res.error || 'Failed to delete location');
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

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary flex items-center gap-2">
          <MapPin className="text-primary" />
          Manage Service Locations
        </h1>
        <p className="text-muted-foreground font-light italic">
          Add or remove service coverage locations that display in the landing page footer.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Add Location Form */}
        <div className="md:col-span-1">
          <Card className="border-none shadow-sm">
            <CardHeader className="border-b pb-6">
              <CardTitle className="text-lg font-headline text-primary">Add Location</CardTitle>
              <CardDescription>Enter new coverage territory details.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <form id="add-location-form" action={formAction} className="space-y-4">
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
                  <Label htmlFor="name" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Location Name</Label>
                  <Input id="name" name="name" required placeholder="e.g. Pune" className="h-11 bg-muted/20 border-none animate-in duration-300" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Status</Label>
                  <Select name="status" defaultValue="active">
                    <SelectTrigger className="h-11 bg-muted/20 border-none">
                      <SelectValue placeholder="Select status..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="coming soon">Coming Soon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" disabled={isPending} className="w-full h-11 bg-primary hover:bg-accent text-white font-semibold mt-4 shadow-lg shadow-primary/10 flex items-center justify-center gap-2">
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      Add Location
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Locations List */}
        <div className="md:col-span-2">
          <Card className="border-none shadow-sm">
            <CardHeader className="border-b pb-6">
              <CardTitle className="text-lg font-headline text-primary">Covered Locations</CardTitle>
              <CardDescription>Locations currently registered in the database.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-[10px] uppercase tracking-widest text-muted-foreground bg-muted/30 border-b">
                    <tr>
                      <th className="px-6 py-4 font-bold">Location Name</th>
                      <th className="px-6 py-4 font-bold">Status</th>
                      <th className="px-6 py-4 font-bold text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {locations.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground italic font-light">
                          No locations active.
                        </td>
                      </tr>
                    ) : (
                      locations.map((loc) => (
                        <tr key={loc.id} className="hover:bg-muted/5 transition-colors">
                          <td className="px-6 py-4 font-medium text-foreground">{loc.name}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              loc.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {loc.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  disabled={deletePending === loc.id}
                                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                                  title="Delete Location"
                                >
                                  {deletePending === loc.id ? (
                                    <Loader2 className="animate-spin text-destructive" size={16} />
                                  ) : (
                                    <Trash2 size={16} />
                                  )}
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="text-left">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this location from the service list.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(loc.id)} className="bg-destructive hover:bg-destructive/90 text-white">
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
