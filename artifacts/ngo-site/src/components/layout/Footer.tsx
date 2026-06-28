import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-2xl font-bold">HopeForward</span>
            </Link>
            <p className="text-background/80 max-w-sm mb-6">
              Building stronger communities, one life at a time. We believe in sustainable support and compassionate action to uplift those in need.
            </p>
          </div>
          
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4 text-background">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-background/80 hover:text-background transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/causes" className="text-background/80 hover:text-background transition-colors">Our Causes</Link>
              </li>
              <li>
                <Link href="/donate" className="text-background/80 hover:text-background transition-colors">Donate</Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/80 hover:text-background transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4 text-background">Contact Info</h3>
            <address className="not-italic text-background/80 space-y-3">
              <p>[Placeholder] 123 Community Lane<br />Compassion City, CC 10293</p>
              <p>Email: hello@hopeforward.org</p>
              <p>Phone: (555) 123-4567</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} HopeForward Foundation. All rights reserved.
          </p>
          <div className="text-background/60 text-sm">
            [Placeholder] 501(c)(3) Non-Profit Organization
          </div>
        </div>
      </div>
    </footer>
  );
}
