
"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export function FavoriteButton({ attractionId, className }: { attractionId: string, className?: string }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("mysore_favorites") || "[]");
    setIsFavorite(favorites.includes(attractionId));
  }, [attractionId]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const favorites = JSON.parse(localStorage.getItem("mysore_favorites") || "[]");
    let newFavorites;
    
    if (isFavorite) {
      newFavorites = favorites.filter((id: string) => id !== attractionId);
      toast({
        title: "Removed from favorites",
        description: "Attraction has been removed from your saved list.",
      });
    } else {
      newFavorites = [...favorites, attractionId];
      toast({
        title: "Added to favorites",
        description: "Attraction has been saved to your list.",
      });
    }
    
    localStorage.setItem("mysore_favorites", JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event("favoritesChanged"));
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(
        "rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-all",
        isFavorite ? "text-primary" : "text-white",
        className
      )}
      onClick={toggleFavorite}
    >
      <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
    </Button>
  );
}
