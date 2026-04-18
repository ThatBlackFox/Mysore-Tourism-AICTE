import Image from "next/image";
import Link from "next/link";
import { Compass, Sparkles, MapPin, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ATTRACTIONS } from "@/lib/attractions";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const featured = ATTRACTIONS.slice(0, 3);
  const heroImage = PlaceHolderImages.find(img => img.id === 'mysore-palace')?.imageUrl || "https://images.unsplash.com/photo-1590766940554-634a7ed41450?fm=jpg";

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-background overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center">
        <Image
          src={heroImage}
          alt="Mysore Palace"
          fill
          className="object-cover brightness-50"
          priority
          data-ai-hint="Mysore Palace"
        />
        <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-5xl md:text-8xl font-headline font-bold text-primary mb-6 leading-tight">
              Experience the <br /> <span className="text-foreground">Royal Heritage</span>
            </h1>
            <p className="text-lg md:text-2xl text-foreground/80 mb-8 font-body max-w-xl mx-auto md:mx-0">
              Discover the cultural capital of Karnataka. From grand palaces to lush gardens, Mysore awaits your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="bg-primary text-background hover:bg-primary/90 rounded-full px-8">
                <Link href="/explore">Start Exploring</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 rounded-full px-8">
                <Link href="/itinerary" className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  AI Itinerary
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Attractions */}
      <section className="py-20 container mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2">Iconic Sites</h2>
            <p className="text-muted-foreground">The most beloved landmarks of the royal city.</p>
          </div>
          <Link href="/explore" className="text-primary hover:underline flex items-center gap-1 font-medium">
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((attraction) => (
            <Card key={attraction.id} className="group overflow-hidden border-none bg-card hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={attraction.image}
                  alt={attraction.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={attraction.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <FavoriteButton 
                  attractionId={attraction.id} 
                  className="absolute top-4 right-4 z-20"
                />
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="inline-block px-2 py-1 rounded-md bg-primary text-background text-xs font-bold mb-2">
                    {attraction.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-headline font-bold mb-2 text-primary group-hover:text-primary/80 transition-colors">
                  {attraction.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {attraction.description}
                </p>
                <Button asChild variant="link" className="p-0 text-primary hover:text-primary/80">
                  <Link href={`/attractions/${attraction.id}`} className="flex items-center gap-1">
                    Read More <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Stats / Info */}
      <section className="bg-primary/5 py-16 border-y border-primary/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-1">50+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Attractions</div>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-1">1000y</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">of History</div>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-1">4.8/5</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Visitor Rating</div>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">AI Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/10 bg-card">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Compass className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold text-primary">Mysore Royal Guide</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Mysore Royal Guide. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
