'use client';

import React, { useState, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Star, Loader2 } from 'lucide-react';
import { createReviewAction } from '@/app/actions/reviews';

export function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    formData.append('rating', rating.toString());
    const res = await createReviewAction(prevState, formData);
    if (res?.success) {
      const form = document.getElementById('review-form') as HTMLFormElement;
      if (form) form.reset();
      setRating(5);
    }
    return res;
  }, null);

  return (
    <form id="review-form" action={formAction} className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-xl font-headline font-semibold text-primary">Share Your Experience</h3>
        <p className="text-xs text-muted-foreground font-light">
          We value your feedback. Tell us how we helped shape your timeless memories.
        </p>
      </div>

      {state?.error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
          {state.error}
        </div>
      )}
      {state?.success && (
        <div className="p-4 rounded-xl bg-emerald/10 border border-emerald/20 text-emerald-850 text-sm font-medium">
          {state.message}
        </div>
      )}

      <div className="space-y-2">
        <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Rating</Label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(null)}
              className="text-primary focus:outline-none transition-transform hover:scale-110"
            >
              <Star
                size={28}
                fill={star <= (hoverRating ?? rating) ? 'currentColor' : 'none'}
                className={star <= (hoverRating ?? rating) ? 'text-primary' : 'text-muted-foreground/30'}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="role" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Your Role</Label>
        <Input
          id="role"
          name="role"
          placeholder="e.g. Bride, Groom, Corporate Planner"
          required
          className="h-11 bg-muted/20 border-none focus-visible:ring-primary"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="comment" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Your Review</Label>
        <Textarea
          id="comment"
          name="comment"
          placeholder="Share your thoughts about our curation..."
          required
          rows={4}
          className="bg-muted/20 border-none focus-visible:ring-primary resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full h-12 bg-primary hover:bg-accent text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/10"
      >
        {isPending ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Submitting Review...
          </>
        ) : (
          'Submit Curation Review'
        )}
      </Button>
    </form>
  );
}
