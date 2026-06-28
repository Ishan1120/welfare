import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, BookOpen, HeartPulse, Droplet, Sprout } from "lucide-react";

export function Home() {
  const causes = [
    {
      title: "Education",
      description: "[Placeholder] Providing access to quality learning materials and safe school environments for children in underserved regions.",
      icon: BookOpen,
      image: "https://picsum.photos/seed/ngo-edu/600/400"
    },
    {
      title: "Healthcare",
      description: "[Placeholder] Delivering essential medical supplies and funding mobile clinics to ensure basic health rights are met.",
      icon: HeartPulse,
      image: "https://picsum.photos/seed/ngo-health/600/400"
    },
    {
      title: "Clean Water",
      description: "[Placeholder] Building sustainable wells and filtration systems to bring safe drinking water to rural communities.",
      icon: Droplet,
      image: "https://picsum.photos/seed/ngo-water/600/400"
    },
    {
      title: "Food Security",
      description: "[Placeholder] Establishing community gardens and emergency food banks to combat malnutrition and hunger.",
      icon: Sprout,
      image: "https://picsum.photos/seed/ngo-food/600/400"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-secondary py-20 md:py-32">
          <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/ngo-hero/1920/1080')] bg-cover bg-center mix-blend-multiply" />
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                HopeForward Foundation
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-tight mb-6">
                Building stronger communities, one life at a time.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                We believe in action driven by compassion. Join us in providing sustainable support and critical resources to those who need it most.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full text-base px-8 py-6">
                  <Link href="/donate">Make a Donation</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full text-base px-8 py-6 border-2 hover:bg-secondary">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Blurb */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-foreground">A community that genuinely cares</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              [Placeholder] Founded on the belief that everyone deserves a foundation of dignity and hope, we work directly with local leaders to identify needs and implement lasting solutions. We aren't just an organization; we are a collective of individuals dedicated to elevating humanity through focused, empathetic action.
            </p>
            <Button asChild variant="link" className="text-primary hover:text-primary/80 text-base font-semibold group">
              <Link href="/about" className="flex items-center">
                Read our story <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Causes Grid */}
        <section className="py-20 md:py-24 bg-card border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-serif mb-4 text-foreground">Our Areas of Focus</h2>
                <p className="text-muted-foreground">Targeted initiatives designed to address the root causes of inequity.</p>
              </div>
              <div className="hidden md:block">
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/causes">View All Causes</Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {causes.map((cause, index) => (
                <div key={index} className="group rounded-2xl border border-border overflow-hidden bg-background hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img 
                      src={cause.image} 
                      alt={cause.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4 text-primary">
                      <cause.icon className="h-6 w-6" />
                      <h3 className="text-2xl font-serif text-foreground">{cause.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {cause.description}
                    </p>
                    <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-primary hover:text-primary/80 group/btn">
                      <Link href="/donate" className="flex items-center">
                        Support this cause <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 md:hidden flex justify-center">
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/causes">View All Causes</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
