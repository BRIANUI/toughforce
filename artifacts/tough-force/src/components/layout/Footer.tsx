import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import logoPath from "@assets/WhatsApp_Image_2026-05-21_at_20.17.57_1779817248972.jpeg";

export function Footer() {
  return (
    <footer className="bg-[#04060f] text-muted-foreground border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="inline-flex mb-6 group">
              <div className="relative p-1.5">
                <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/70 transition-all duration-300 group-hover:border-primary group-hover:w-5 group-hover:h-5" />
                <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/70 transition-all duration-300 group-hover:border-primary group-hover:w-5 group-hover:h-5" />
                <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/70 transition-all duration-300 group-hover:border-primary group-hover:w-5 group-hover:h-5" />
                <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/70 transition-all duration-300 group-hover:border-primary group-hover:w-5 group-hover:h-5" />
                <img
                  src={logoPath}
                  alt="Tough Force Security Solutions"
                  className="h-20 w-auto object-contain block"
                />
              </div>
            </Link>
            <p className="text-sm mb-6 leading-relaxed">
              Making cities, businesses & lives safer. Professional private security solutions you can trust across Kenya.
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground/70">
              <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
              Operating nationwide — all 47 counties
            </div>
          </div>

          <div>
            <h3 className="text-foreground font-bold text-lg mb-6 border-b border-border pb-2">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">Our Services</Link></li>
              <li><Link href="/industries" className="hover:text-primary transition-colors text-sm">Industries Served</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors text-sm">Gallery</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors text-sm">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold text-lg mb-6 border-b border-border pb-2">Our Services</h3>
            <ul className="space-y-3">
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">Manned Guarding</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">CCTV Installation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">Corporate Security</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">VIP Protection</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">Mobile Patrol</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors text-sm">Alarm Response</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold text-lg mb-6 border-b border-border pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Ibada Plaza Suite 1C, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:0711082124" className="text-sm hover:text-primary transition-colors">0711 082 124</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a href="https://wa.me/254737739547" className="text-sm hover:text-accent transition-colors">0737 739 547 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:info@toughforcesecurity.co.ke" className="text-sm hover:text-primary transition-colors">info@toughforcesecurity.co.ke</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Tough Force Security Solutions. All rights reserved. | Nairobi, Kenya</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/request-quote" className="text-primary font-bold hover:underline">Get a Free Quote</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
