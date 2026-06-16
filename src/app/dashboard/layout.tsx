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
  Bell
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
    { icon: Calendar, label: 'Bookings', href: '/dashboard/bookings' },
    { icon: Sparkles, label: 'AI Package Architect', href: '/dashboard/ai-architect' },
    { icon: Camera, label: 'Photo Studio', href: '/dashboard/photo-studio' },
    { icon: FileText, label: 'Quotations', href: '/dashboard/quotations' },
    { icon: CreditCard, label: 'Payments', href: '/dashboard/payments' },
    { icon: MessageSquare, label: 'Reviews', href: '/dashboard/reviews' },
    { icon: MapPin, label: 'Locations', href: '/dashboard/locations' },
    { icon: ClipboardList, label: 'Audit Log', href: '/dashboard/audit-log' },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-muted/20 overflow-hidden">
        <Sidebar className="border-r border-border">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-headline font-bold">E</div>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-primary">EverAfter</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-light">Dashboard</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-6 text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">Management</SidebarGroupLabel>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton asChild tooltip={item.label} className="px-6 py-6 hover:bg-primary/10 transition-colors">
                      <Link href={item.href} className="flex items-center gap-3">
                        <item.icon size={18} className="text-muted-foreground group-hover:text-primary" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>

            <SidebarGroup className="mt-auto">
              <SidebarGroupLabel className="px-6 text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">System</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild className="px-6 py-6 hover:bg-primary/10 transition-colors">
                    <Link href="/dashboard/settings" className="flex items-center gap-3">
                      <Settings size={18} className="text-muted-foreground" />
                      <span className="text-sm font-medium">Settings</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild className="px-6 py-6 hover:bg-destructive/10 transition-colors">
                    <Link href="/" className="flex items-center gap-3 text-destructive">
                      <LogOut size={18} />
                      <span className="text-sm font-medium">Logout</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset className="flex flex-col w-full overflow-hidden">
          <header className="h-16 border-b bg-white flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-4 w-px bg-border hidden md:block" />
              <h2 className="text-sm font-semibold text-muted-foreground hidden md:block uppercase tracking-widest">Enterprise Platform</h2>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell size={18} className="text-muted-foreground" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </Button>
              <div className="flex items-center gap-3 pl-4 border-l">
                <div className="flex flex-col items-end text-right">
                  <span className="text-xs font-bold text-primary">Alexander Luxe</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-tighter">Premium Customer</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                  <Image src="https://picsum.photos/seed/user/100/100" alt="User" width={32} height={32} />
                </div>
              </div>
            </div>
          </header>
          <main className="flex-grow overflow-auto p-6 lg:p-10">
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
