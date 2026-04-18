
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ATTRACTIONS, Attraction } from "@/lib/attractions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Compass, Navigation, Info, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MapPage() {
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 relative overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-[#30222A]">
          {/* Simple Grid/Line based map mock for visual appeal */}
          <div className="absolute inset-0 opacity-10" 
            style={{ 
              backgroundImage: `radial-gradient(#FBC444 1px, transparent 1px)`,
              backgroundSize: '40px 40px' 
            }} 
          />
          
          {/* Mock Attraction Pins */}
          {ATTRACTIONS.map((attr, idx) => {
            // Distribute markers roughly around the center for visual effect
            const top = 30 + (idx * 12) % 40;
            const left = 20 + (idx * 15) % 60;
            
            return (
              <button
                key={attr.id}
                className={cn(
                  "absolute z-10 transition-all duration-300 group",
                  selectedAttraction?.id === attr.id ? "scale-125 z-20" : "hover:scale-110"
                )}
                style={{ top: `${top}%`, left: `${left}%` }}
                onClick={() => setSelectedAttraction(attr)}
              >
                <div className={cn(
                  "relative flex flex-col items-center",
                  selectedAttraction?.id === attr.id ? "text-primary" : "text-primary/70"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-full bg-background border-2 flex items-center justify-center shadow-lg transition-colors",
                    selectedAttraction?.id === attr.id ? "border-primary" : "border-primary/30"
                  )}>
                    <MapPin className="h-5 w-5 fill-current" />
                  </div>
                  <div className={cn(
                    "mt-2 px-2 py-1 rounded bg-background/80 backdrop-blur-sm border border-primary/20 whitespace-nowrap text-[10px] font-bold uppercase tracking-wider transition-opacity",
                    selectedAttraction?.id === attr.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  )}>
                    {attr.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Map UI Overlay */}
        <div className="absolute top-6 left-6 right-6 flex flex-col gap-4 pointer-events-none">
          <div className="flex justify-between items-center pointer-events-auto">
            <h1 className="text-2xl font-headline font-bold text-primary bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-primary/20">
              Interactive Map
            </h1>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" className="rounded-full bg-background/80 border-primary/20 text-primary">
                <Navigation className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Selected Attraction Card Overlay */}
        {selectedAttraction && (
          <div className="absolute bottom-24 md:bottom-10 left-6 right-6 md:left-auto md:right-10 md:w-96 z-30 animate-in slide-in-from-bottom-8 duration-300">
            <Card className="border-primary/20 bg-card/95 backdrop-blur-md overflow-hidden shadow-2xl">
              <div className="relative h-40">
                <Image
                  src={selectedAttraction.image}
                  alt={selectedAttraction.name}
                  fill
                  className="object-cover"
                  data-ai-hint={selectedAttraction.name}
                />
                <button 
                  onClick={() => setSelectedAttraction(null)}
                  className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-background/80 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-headline font-bold text-primary mb-2">{selectedAttraction.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {selectedAttraction.description}
                </p>
                <div className="flex gap-3">
                  <Button asChild className="flex-1 bg-primary text-background hover:bg-primary/90 rounded-full">
                    <Link href={`/attractions/${selectedAttraction.id}`}>
                      Details
                    </Link>
                  </Button>
                  <Button variant="outline" className="flex-1 border-primary/20 text-primary hover:bg-primary/10 rounded-full">
                    Directions
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Instructions */}
        {!selectedAttraction && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-40">
            <Compass className="h-20 w-20 text-primary mx-auto mb-4 animate-pulse" />
            <p className="font-headline text-2xl text-primary">Tap a marker to explore</p>
          </div>
        )}
      </div>
    </div>
  );
}
