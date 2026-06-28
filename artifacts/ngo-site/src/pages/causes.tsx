import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, HeartPulse, Droplet, Sprout, Users } from "lucide-react";

export function Causes() {
  const causes = [
    {
      title: "Education",
      description: "[Placeholder] Providing access to quality learning materials, school infrastructure, and scholarships for children in underserved regions to break generational cycles.",
      icon: BookOpen,
      image: "https://picsum.photos/seed/ngo-edu/800/600"
    },
    {
      title: "Healthcare",
      description: "[Placeholder] Delivering essential medical supplies, funding mobile clinics, and supporting preventative care programs to ensure basic health rights are met.",
      icon: HeartPulse,
      image: "https://picsum.photos/seed/ngo-health/800/600"
    },
    {
      title: "Clean Water",
      description: "[Placeholder] Building sustainable wells, rainwater harvesting systems, and community filtration to bring safe drinking water to rural areas.",
      icon: Droplet,
      image: "https://picsum.photos/seed/ngo-water/800/600"
    },
    {
      title: "Food Security",
      description: "[Placeholder] Establishing community gardens, agricultural training, and emergency food banks to combat malnutrition and build local resilience.",
      icon: Sprout,
      image: "https://picsum.photos/seed/ngo-food/800/600"
    },
    {
      title: "Women Empowerment",
      description: "[Placeholder] Facilitating micro-loans, vocational training, and leadership workshops to support women as primary drivers of community economic growth.",
      icon: Users,
      image: "https://picsum.photos/seed/ngo-women/800/600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow">
        {/* Page Header */}
        <div className="bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Our Causes</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              We focus our efforts where they can make the most sustainable, long-lasting impact.
            </p>
          </div>
        </div>

        {/* Causes Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {causes.map((cause, index) => (
                <div key={index} className="flex flex-col rounded-2xl border border-border overflow-hidden bg-card hover:shadow-md transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={cause.image} 
                      alt={cause.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center gap-3 mb-4 text-primary">
                      <cause.icon className="h-5 w-5" />
                      <h3 className="text-xl font-serif text-foreground">{cause.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-8 flex-grow">
                      {cause.description}
                    </p>
                    <Button asChild className="w-full rounded-full">
                      <Link href="/donate">Support This Cause</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
