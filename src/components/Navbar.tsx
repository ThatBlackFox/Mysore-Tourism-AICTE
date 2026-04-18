
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, Heart, Compass, Home, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Home },
  { name: "Explore", href: "/explore", icon: Compass },
  { name: "Map", href: "/map", icon: Map },
  { name: "AI Plan", href: "/itinerary", icon: Sparkles },
  { name: "Saved", href: "/favorites", icon: Heart },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-md border-t border-primary/20 px-4 py-2">
        <ul className="flex justify-between items-center">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-1 transition-all duration-300",
                    isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-primary/70"
                  )}
                >
                  <Icon className={cn("h-5 w-5", isActive && "fill-primary/20")} />
                  <span className="text-[10px] font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Top Nav */}
      <header className="hidden md:block sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/10">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Compass className="h-5 w-5 text-background" />
            </div>
            <span className="font-headline text-xl font-bold tracking-tight text-primary">
              Mysore Royal Guide
            </span>
          </Link>
          
          <nav>
            <ul className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2 text-sm font-medium transition-colors",
                        isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
