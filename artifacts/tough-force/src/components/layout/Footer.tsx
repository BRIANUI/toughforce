import { Link } from "wouter";
import { Shield, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050811] text-muted-foreground border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Shield className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight leading-none text-foreground uppercase">TOUGH FORCE</span>
                <span className="text-primary text-[10px] font-bold tracking-widest leading-none">SECURITY</span>
              </div>
            </Link>
            <p className="text-sm mb-6">
              Making cities, businesses & lives safer. Professional private security solutions you can trust across Kenya.
            </p>
          </div>

          <div>
            <h3 className="text-foreground font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/industries" className="hover:text-primary transition-colors">Industries Served</Link></li>
              <li><Link href="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li><Link href="/services" className="hover:text-primary transition-colors">Manned Guarding</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">CCTV Installation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Corporate Security</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">VIP Protection</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Alarm Response</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Ibada Plaza Suite 1C, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>0711082124</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>info@toughforcesecurity.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Tough Force Security. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
