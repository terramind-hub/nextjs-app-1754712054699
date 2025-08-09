'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { 
  Activity, 
  BarChart3, 
  Dumbbell, 
  Target, 
  User, 
  Menu, 
  Home,
  Calendar,
  BookOpen,
  TrendingUp,
  Settings,
  X
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

const navigationItems = [
  {
    title: 'Home',
    href: '/',
    icon: Home,
    description: 'Welcome to FitTracker'
  },
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Activity,
    description: 'Overview of your fitness metrics'
  },
  {
    title: 'Workouts',
    href: '/workouts',
    icon: Dumbbell,
    description: 'Track and log your workouts'
  },
  {
    title: 'Exercises',
    href: '/exercises',
    icon: BookOpen,
    description: 'Browse exercise library'
  },
  {
    title: 'Progress',
    href: '/progress',
    icon: TrendingUp,
    description: 'View your fitness progress'
  },
  {
    title: 'Goals',
    href: '/goals',
    icon: Target,
    description: 'Set and track your goals'
  },
  {
    title: 'Profile',
    href: '/profile',
    icon: User,
    description: 'Manage your profile and settings'
  }
];

function NavigationContent({ onItemClick }: { onItemClick?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onItemClick}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              isActive 
                ? "bg-accent text-accent-foreground" 
                : "text-muted-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{item.title}</span>
            {isActive && (
              <Badge variant="secondary" className="ml-auto">
                Active
              </Badge>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavigation() {
  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-50 bg-background border-r">
      <div className="flex flex-col h-full">
        {/* Logo/Brand */}
        <div className="flex items-center gap-2 px-6 py-4 border-b">
          <Activity className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">FitTracker</span>
        </div>
        
        {/* Navigation */}
        <div className="flex-1 px-3 py-4">
          <NavigationContent />
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t">
          <p className="text-xs text-muted-foreground">
            Track your fitness journey
          </p>
        </div>
      </div>
    </aside>
  );
}

function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div className="flex items-center gap-2">
                <Activity className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">FitTracker</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Navigation */}
            <div className="flex-1 px-3 py-4">
              <NavigationContent onItemClick={() => setIsOpen(false)} />
            </div>
            
            {/* Footer */}
            <div className="px-6 py-4 border-t">
              <p className="text-xs text-muted-foreground">
                Track your fitness journey
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function TopBar() {
  const pathname = usePathname();
  const currentPage = navigationItems.find(item => item.href === pathname);
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 md:px-6">
        <MobileNavigation />
        
        {/* Page Title */}
        <div className="flex items-center gap-2 ml-4 md:ml-0">
          {currentPage && (
            <>
              <currentPage.icon className="h-5 w-5 text-muted-foreground" />
              <div>
                <h1 className="text-lg font-semibold">{currentPage.title}</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {currentPage.description}
                </p>
              </div>
            </>
          )}
        </div>
        
        {/* Spacer */}
        <div className="flex-1" />
        
        {/* Right side actions could go here */}
        <div className="flex items-center gap-2">
          {/* Theme toggle or user menu could go here */}
        </div>
      </div>
    </header>
  );
}

export function Navigation() {
  return (
    <>
      <DesktopNavigation />
      <TopBar />
    </>
  );
}

export default Navigation;