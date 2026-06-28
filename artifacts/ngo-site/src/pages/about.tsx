import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow">
        {/* Page Header */}
        <div className="bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">About Us</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Learn about our origins, our mission, and the values that drive everything we do.
            </p>
          </div>
        </div>

        {/* Content Sections */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-16">
              
              {/* Mission & Vision */}
              <div className="space-y-8">
                <div className="prose prose-lg max-w-none">
                  <h2 className="text-3xl font-serif text-foreground">Our Mission</h2>
                  <p className="text-muted-foreground">
                    [Placeholder] To foster resilient communities by providing sustainable resources, education, and healthcare access to vulnerable populations. We empower individuals to break the cycle of poverty and build a foundation for long-term prosperity.
                  </p>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <h2 className="text-3xl font-serif text-foreground">Our Vision</h2>
                  <p className="text-muted-foreground">
                    [Placeholder] A world where every person, regardless of their birthplace or circumstances, has the fundamental resources needed to live with dignity and the opportunity to realize their full potential.
                  </p>
                </div>
              </div>

              {/* Image break */}
              <div className="rounded-2xl overflow-hidden shadow-sm">
                <img 
                  src="https://picsum.photos/seed/ngo-about/1200/600" 
                  alt="Community gathering" 
                  className="w-full h-auto object-cover aspect-[2/1]"
                />
              </div>

              {/* Our Story */}
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-serif text-foreground">Our Story</h2>
                <p className="text-muted-foreground">
                  [Placeholder] HopeForward Foundation began in 2010 when a small group of local volunteers saw a critical gap in emergency response systems. What started as a grassroots initiative to deliver clean water during a regional drought quickly evolved into a comprehensive welfare organization. 
                </p>
                <p className="text-muted-foreground">
                  [Placeholder] Over the last decade, we have expanded our reach, shifting from reactive relief to proactive, sustainable development. We recognized that true change requires listening to the community, not dictating to them. Today, we operate programs across four main pillars—education, healthcare, water, and food security—all while maintaining the warm, human-first approach we started with. We are not a distant corporate charity; we are your neighbors, committed to mutual uplift.
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
