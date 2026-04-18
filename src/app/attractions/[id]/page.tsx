
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ATTRACTIONS } from "@/lib/attractions";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, History, Info, ChevronLeft, ArrowRight } from "lucide-react";

export default function AttractionDetailPage({ params }: { params: { id: string } }) {
  const attraction = ATTRACTIONS.find((a) => a.id === params.id);

  if (!attraction) {
    notFound();
  }

  return (
    <div className="min-h-screen pb-20 md:pb-10 bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={attraction.image}
          alt={attraction.name}
          fill
          className="object-cover"
          priority
          data-ai-hint={attraction.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="absolute top-6 left-6 z-20">
          <Button asChild variant="ghost" className="rounded-full bg-background/20 backdrop-blur-md text-white hover:bg-background/40">
            <Link href="/explore">
              <ChevronLeft className="h-5 w-5 mr-1" />
              Back
            </Link>
          </Button>
        </div>

        <div className="absolute bottom-10 left-0 right-0 z-10">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary text-background text-xs font-bold mb-4 uppercase tracking-widest">
                  {attraction.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary drop-shadow-lg">
                  {attraction.name}
                </h1>
              </div>
              <div className="flex gap-4">
                <FavoriteButton attractionId={attraction.id} className="h-12 w-12 scale-125" />
                <Button asChild className="bg-primary text-background hover:bg-primary/90 rounded-full h-12 px-8 font-bold">
                  <Link href="/map" className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Find on Map
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="bg-card border border-primary/10 p-1 rounded-full mb-8">
                <TabsTrigger value="about" className="rounded-full flex-1 data-[state=active]:bg-primary data-[state=active]:text-background">
                  <Info className="h-4 w-4 mr-2" />
                  About
                </TabsTrigger>
                <TabsTrigger value="history" className="rounded-full flex-1 data-[state=active]:bg-primary data-[state=active]:text-background">
                  <History className="h-4 w-4 mr-2" />
                  History
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="about" className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="prose prose-invert prose-lg max-w-none">
                  <p className="text-foreground/90 leading-relaxed text-lg mb-6">
                    {attraction.longDescription}
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="history" className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="prose prose-invert prose-lg max-w-none">
                  <p className="text-foreground/90 leading-relaxed text-lg mb-6">
                    {attraction.history}
                  </p>
                </div>
              </TabsContent>
            </Tabs>

            {/* Photo Gallery (Placeholders) */}
            <div>
              <h2 className="text-2xl font-headline font-bold mb-6 text-primary flex items-center gap-2">
                Gallery
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                    <Image
                      src={`https://picsum.photos/seed/mysore_gal_${attraction.id}_${i}/600/600`}
                      alt={`${attraction.name} view ${i}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      data-ai-hint={attraction.name}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / Quick Info */}
          <div className="space-y-6">
            <div className="bg-card rounded-3xl p-8 border border-primary/10 sticky top-24">
              <h3 className="text-xl font-headline font-bold text-primary mb-6 border-b border-primary/10 pb-4">
                Visitor Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Operating Hours</h4>
                    <p className="text-muted-foreground text-sm">{attraction.operatingHours}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Location</h4>
                    <p className="text-muted-foreground text-sm">Mysore, Karnataka, India</p>
                  </div>
                </div>

                <div className="pt-6">
                  <Button asChild className="w-full bg-primary text-background hover:bg-primary/90 rounded-full h-12">
                    <Link href="/itinerary" className="flex items-center gap-2">
                      Plan Visit with AI
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
