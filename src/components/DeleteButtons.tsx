'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Trash2, Loader2, Check } from 'lucide-react';
import { deleteBookingAction, confirmBookingAction } from '@/app/actions/bookings';
import { deleteReviewAction } from '@/app/actions/reviews';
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

export function DeleteBookingButton({ id }: { id: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    const res = await deleteBookingAction(id);
    if (res?.error) {
      alert(res.error);
    } else {
      router.refresh();
    }
    setIsDeleting(false);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          disabled={isDeleting}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8 transition-colors"
          title="Delete Enquiry"
        >
          {isDeleting ? (
            <Loader2 className="animate-spin text-destructive" size={16} />
          ) : (
            <Trash2 size={16} />
          )}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this booking enquiry.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90 text-white">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function DeleteReviewButton({ id }: { id: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    const res = await deleteReviewAction(id);
    if (res?.error) {
      alert(res.error);
    } else {
      router.refresh();
    }
    setIsDeleting(false);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          disabled={isDeleting}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8 transition-colors"
          title="Delete Review"
        >
          {isDeleting ? (
            <Loader2 className="animate-spin text-destructive" size={16} />
          ) : (
            <Trash2 size={16} />
          )}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this customer review.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90 text-white">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function MarkBookingDoneButton({ id, status }: { id: string; status: string }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handleMarkDone = async () => {
    if (status === 'Confirmed') {
      alert('This enquiry is already marked as done.');
      return;
    }

    setIsProcessing(true);
    const res = await confirmBookingAction(id);
    if (res?.error) {
      alert(res.error);
    } else {
      router.refresh();
    }
    setIsProcessing(false);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          disabled={isProcessing || status === 'Confirmed'}
          className={`h-8 w-8 transition-colors ${
            status === 'Confirmed' 
              ? 'text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50/10 cursor-not-allowed opacity-50' 
              : 'text-muted-foreground hover:text-emerald-600 hover:bg-emerald-50'
          }`}
          title={status === 'Confirmed' ? 'Enquiry is Done' : 'Mark as Done'}
        >
          {isProcessing ? (
            <Loader2 className="animate-spin text-emerald-600" size={16} />
          ) : (
            <Check size={16} />
          )}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Booking Enquiry</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to mark this booking enquiry as done/confirmed?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleMarkDone} className="bg-primary hover:bg-accent text-white">
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
