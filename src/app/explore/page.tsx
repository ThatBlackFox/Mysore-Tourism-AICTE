
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ATTRACTIONS, Attraction } from "@/lib/attractions";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Heritage", "Nature", "Spiritual", "Market"];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAttractions = ATTRACTIONS.filter((attr) => {
    const matchesCategory = activeCategory === "All" || attr.category === activeCategory;
    const matchesSearch = attr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         attr.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-20 md:pb-10 bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Explore Mysore</h1>
          <p className="text-muted-foreground text-lg">
            Browse through the landmarks, gardens, and markets of the cultural capital.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant="outline"
                size="sm"
                className={cn(
                  "rounded-full px-6 transition-all",
                  activeCategory === cat 
                    ? "bg-primary text-background border-primary hover:bg-primary/90" 
                    : "border-primary/20 text-muted-foreground hover:border-primary/50 hover:text-primary"
                )}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search attractions..."
              className="pl-10 rounded-full border-primary/20 bg-card focus-visible:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        {filteredAttractions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAttractions.map((attraction) => (
              <Link 
                key={attraction.id} 
                href={`/attractions/${attraction.id}`}
                className="group block"
              >
                <div className="relative bg-card rounded-2xl overflow-hidden border border-primary/5 hover:border-primary/20 transition-all duration-300">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={attraction.image}
                      alt={attraction.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint={attraction.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <FavoriteButton 
                      attractionId={attraction.id} 
                      className="absolute top-4 right-4 z-10"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {attraction.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-headline font-bold text-primary group-hover:translate-x-1 transition-transform mb-2">
                      {attraction.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {attraction.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details <ChevronRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card/50 rounded-3xl border border-dashed border-primary/20">
            <Compass className="h-12 w-12 text-primary/30 mx-auto mb-4" />
            <h3 className="text-xl font-headline font-bold text-primary mb-2">No Attractions Found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
            <Button 
              variant="link" 
              className="mt-4 text-primary"
              onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
