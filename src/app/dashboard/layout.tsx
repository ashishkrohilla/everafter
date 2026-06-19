import React from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  Calendar, 
  Package, 
  FileText, 
  CreditCard, 
  MessageSquare, 
  Camera, 
  User, 
  Settings, 
  LogOut,
  Sparkles,
  MapPin,
  ClipboardList,
  Bell,
  Image as ImageIcon
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const isAdmin = user?.email === 'everaftermumbai@gmail.com';

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background p-8 lg:p-12 overflow-auto">
        <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
          {children}
        </div>
      </div>
    );
  }

  let profileName = 'Alexander Luxe';
  let profileRole = 'Premium Curator';
  let profileImage = 'https://picsum.photos/seed/user/100/100';

  if (user) {
    if (isAdmin) {
      profileName = 'EverAfter Mumbai';
      profileRole = 'Admin Curator';
      profileImage = 'https://picsum.photos/seed/admin/100/100';
    } else {
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();
      profileName = profile?.full_name || user.email?.split('@')[0] || 'Client';
      profileRole = '';
      profileImage = `https://picsum.photos/seed/${user.id}/100/100`;
    }
  }

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', href: isAdmin ? '/dashboard' : '/' },
    { icon: Calendar, label: 'Bookings', href: '/dashboard/bookings' },
    ...(isAdmin ? [{ icon: ImageIcon, label: 'Manage Gallery', href: '/dashboard/gallery' }] : []),
    { icon: MessageSquare, label: 'Reviews', href: '/dashboard/reviews' },
    ...(isAdmin ? [{ icon: MapPin, label: 'Locations', href: '/dashboard/locations' }] : []),
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border bg-white/50 backdrop-blur-md">
          <SidebarHeader className="p-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 relative flex-shrink-0">
                <Image src="/logo.png" alt="Everafter Logo" fill className="object-contain" priority />
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-primary text-lg">EverAfter</span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Photobooth</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-8 text-[9px] uppercase tracking-[0.3em] text-primary/60 font-bold mb-4">Management</SidebarGroupLabel>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton asChild tooltip={item.label} className="px-8 py-7 hover:bg-primary/5 transition-colors group">
                      <Link href={item.href} className="flex items-center gap-4">
                        <item.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="text-sm font-medium text-foreground/80 group-hover:text-primary">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
 
            <SidebarGroup className="mt-auto">
              <SidebarGroupLabel className="px-8 text-[9px] uppercase tracking-[0.3em] text-primary/60 font-bold mb-4">System</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild className="px-8 py-7 hover:bg-destructive/5 transition-colors group">
                    <Link href="/" className="flex items-center gap-4 text-destructive/80 hover:text-destructive">
                      <LogOut size={18} />
                      <span className="text-sm font-medium">Logout</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
 
        <SidebarInset className="flex flex-col w-full overflow-hidden bg-background">
          <header className="h-20 border-b bg-white/50 backdrop-blur-sm flex items-center justify-between px-8 shrink-0">
            <div className="flex items-center gap-6">
              <SidebarTrigger className="text-primary" />
              <div className="h-6 w-px bg-border hidden md:block" />
              <h2 className="text-[10px] font-bold text-muted-foreground hidden md:block uppercase tracking-[0.3em]">Curating Timeless Moments</h2>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end text-right">
                  <span className="text-xs font-bold text-primary">{profileName}</span>
                  {profileRole && (
                    <span className="text-[8px] text-muted-foreground uppercase tracking-widest font-bold">{profileRole}</span>
                  )}
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center overflow-hidden border border-primary/10 relative">
                  <Image src={profileImage} alt={profileName} fill className="object-cover" />
                </div>
              </div>
            </div>
          </header>
          <main className="flex-grow overflow-auto p-8 lg:p-12">
            <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
