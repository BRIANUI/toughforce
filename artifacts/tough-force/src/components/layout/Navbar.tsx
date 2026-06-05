import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/WhatsApp_Image_2026-05-21_at_20.17.57_1779817248972.jpeg";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/gallery", label: "Gallery" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Emergency banner — deep navy blue */}
      <div className="bg-accent text-accent-foreground py-2 px-4 text-sm font-medium flex justify-between items-center z-50 relative">
        <div className="container mx-auto flex justify-between items-center">
          <span className="hidden sm:inline-block font-semibold tracking-wide">Emergency Response: 24/7 Nationwide Coverage Across Kenya</span>
          <span className="sm:hidden font-semibold">24/7 Emergency Response</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 font-bold"><Phone className="h-4 w-4" /> 0711 082 124</span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
            : "bg-background border-b border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center group" data-testid="link-home-logo">
            <div className="relative p-1">
              <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary transition-all duration-300 group-hover:w-4 group-hover:h-4" />
              <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary transition-all duration-300 group-hover:w-4 group-hover:h-4" />
              <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary transition-all duration-300 group-hover:w-4 group-hover:h-4" />
              <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary transition-all duration-300 group-hover:w-4 group-hover:h-4" />
              <img
                src={logoPath}
                alt="Tough Force Security Solutions"
                className="h-11 w-auto object-contain md:h-13 block"
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
                data-testid={`link-nav-${link.label.toLowerCase().replace(" ", "-")}`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="ml-4 bg-primary text-primary-foreground hover:bg-primary/85 font-bold shadow-md shadow-primary/30"
              data-testid="button-request-quote"
            >
              <Link href="/request-quote">Request Quote</Link>
            </Button>
          </nav>

          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border py-4 shadow-xl">
            <nav className="container mx-auto px-4 flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-semibold py-2 border-b border-border/50 ${
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  }`}
                  data-testid={`link-mobile-${link.label.toLowerCase().replace(" ", "-")}`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="mt-4 bg-primary text-primary-foreground font-bold w-full">
                <Link href="/request-quote">Request Quote</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
