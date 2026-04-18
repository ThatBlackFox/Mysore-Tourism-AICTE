
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ATTRACTIONS, Attraction } from "@/lib/attractions";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";
import { Heart, Compass, ChevronRight, Trash2 } from "lucide-react";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Attraction[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = () => {
    const savedIds = JSON.parse(localStorage.getItem("mysore_favorites") || "[]");
    const favs = ATTRACTIONS.filter(a => savedIds.includes(a.id));
    setFavorites(favs);
    setLoading(false);
  };

  useEffect(() => {
    loadFavorites();
    
    // Listen for changes
    window.addEventListener("favoritesChanged", loadFavorites);
    return () => window.removeEventListener("favoritesChanged", loadFavorites);
  }, []);

  const clearAll = () => {
    localStorage.setItem("mysore_favorites", "[]");
    setFavorites([]);
    window.dispatchEvent(new Event("favoritesChanged"));
  };

  return (
    <div className="min-h-screen pb-20 md:pb-10 bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">My Favorites</h1>
            <p className="text-muted-foreground text-lg">
              Your curated list of must-visit places in Mysore.
            </p>
          </div>
          {favorites.length > 0 && (
            <Button 
              variant="outline" 
              onClick={clearAll}
              className="border-destructive/20 text-destructive hover:bg-destructive hover:text-white rounded-full"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 bg-card rounded-2xl" />
            ))}
          </div>
        ) : favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((attraction) => (
              <div key={attraction.id} className="group bg-card rounded-2xl overflow-hidden border border-primary/5 hover:border-primary/20 transition-all duration-300">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={attraction.image}
                    alt={attraction.name}
                    fill
                    className="object-cover"
                    data-ai-hint={attraction.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <FavoriteButton 
                    attractionId={attraction.id} 
                    className="absolute top-4 right-4 z-10"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-headline font-bold text-primary mb-2">
                    {attraction.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {attraction.description}
                  </p>
                  <Button asChild variant="link" className="p-0 text-primary">
                    <Link href={`/attractions/${attraction.id}`} className="flex items-center gap-1">
                      View Details <ChevronRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-card/50 rounded-3xl border border-dashed border-primary/20">
            <Heart className="h-16 w-16 text-primary/30 mx-auto mb-6" />
            <h3 className="text-2xl font-headline font-bold text-primary mb-4">Your list is empty</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Start exploring Mysore and save your favorite attractions to access them later.
            </p>
            <Button asChild className="bg-primary text-background hover:bg-primary/90 rounded-full px-8">
              <Link href="/explore">Explore Attractions</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
