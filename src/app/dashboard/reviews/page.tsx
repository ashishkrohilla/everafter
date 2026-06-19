import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { getReviewsAction } from '@/app/actions/reviews';
import { DeleteReviewButton } from '@/components/DeleteButtons';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || user.email !== 'everaftermumbai@gmail.com') {
    redirect('/');
  }

  const reviews = await getReviewsAction();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary">Manage Customer Reviews</h1>
        <p className="text-muted-foreground font-light italic">
          Moderate and delete client reviews from the main landing page.
        </p>
      </div>

      {/* Reviews Grid */}
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-headline">Submitted Reviews</CardTitle>
          <CardDescription>
            A list of all reviews submitted by registered clients.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground italic text-center font-light py-12">
              No customer reviews yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-6 rounded-2xl bg-muted/20 border space-y-4 relative group flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-1 text-primary">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <DeleteReviewButton id={rev.id} />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic font-light">
                      "{rev.comment}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-primary">{rev.name}</span>
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{rev.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
