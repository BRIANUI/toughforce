import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Shield, ChevronRight, ShieldAlert, Users, Clock, MapPin, Search } from "lucide-react";
import { useGetTestimonials, getGetTestimonialsQueryKey } from "@workspace/api-client-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { useSiteImage } from "@/lib/use-site-images";

export default function Home() {
  const heroBg = useSiteImage("hero_bg");
  const aboutTeam = useSiteImage("about_team");
  const { data: testimonials } = useGetTestimonials({ query: { queryKey: getGetTestimonialsQueryKey() } });
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (emblaApi) {
      const interval = setInterval(() => emblaApi.scrollNext(), 5000);
      return () => clearInterval(interval);
    }
  }, [emblaApi]);

  const stats = [
    { value: 500, suffix: "+", label: "Clients Protected", icon: ShieldAlert },
    { value: 1200, suffix: "+", label: "Security Personnel", icon: Users },
    { value: 15, suffix: "+", label: "Years Experience", icon: Clock },
    { value: 47, suffix: "", label: "Counties Coverage", icon: MapPin },
  ];

  const servicesPreview = [
    { title: "Manned Guarding", desc: "Highly trained personnel for on-site protection.", icon: Shield },
    { title: "CCTV Installation", desc: "Advanced surveillance systems for 24/7 monitoring.", icon: Search },
    { title: "Corporate Security", desc: "Premium security solutions for businesses.", icon: Users },
    { title: "VIP Protection", desc: "Close protection officers for high-profile individuals.", icon: ShieldAlert },
  ];

  const industries = [
    "Banks", "Schools", "Hospitals", "Warehouses", "Offices", 
    "Construction", "Hotels", "Estates", "Government", "Retail"
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex items-end md:items-center justify-center overflow-hidden" style={{ minHeight: "calc(100svh - 0px)" }}>
        <div 
          className="absolute inset-0 z-0 bg-no-repeat"
          style={{
            backgroundImage: `url('${heroBg}')`,
            backgroundSize: "cover",
            backgroundPosition: "70% center"
          }}
        />
        {/* Mobile: dark gradient from bottom so text is readable */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-background/85 to-background/30 md:hidden" />
        {/* Desktop: gradient from left */}
        <div className="absolute inset-0 z-0 hidden md:block bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 z-0 bg-black/20" />

        <div className="container mx-auto px-4 relative z-10 pt-24 pb-16 md:pt-28 md:pb-24 w-full">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-semibold mb-5 uppercase tracking-wider backdrop-blur-sm">
              <Shield className="h-4 w-4" />
              Elite Security Services
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 tracking-tight max-w-4xl leading-tight">
              Professional Security Solutions <span className="text-primary">You Can Trust</span>
            </h1>
            <p className="text-base md:text-xl text-gray-300 max-w-2xl mb-8 leading-relaxed">
              Protecting businesses, homes, institutions and communities across Kenya with reliable, professional and customized security services.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-12 md:h-14 text-base">
                <Link href="/request-quote">Request Security Assessment <ChevronRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white font-semibold px-8 h-12 md:h-14 text-base bg-transparent backdrop-blur-sm">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section — no negative margin on mobile to avoid overlap */}
      <section className="py-8 md:py-12 bg-secondary border-b border-border relative z-20 mt-0 md:-mt-12 mx-0 md:mx-auto md:container md:rounded-lg shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 0.1} className="text-center group">
              <div className="inline-flex p-3 rounded-xl bg-background/50 mb-4 group-hover:scale-110 transition-transform duration-300 border border-border">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-10 md:mb-14 gap-4">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                What we do
              </h2>
              <p className="text-muted-foreground mt-2 max-w-md">Physical security, technology, and consulting — deployed across Kenya.</p>
            </ScrollReveal>
            <ScrollReveal>
              <Button asChild variant="outline" className="border-border text-foreground hover:bg-primary/10 hover:border-primary/50 shrink-0">
                <Link href="/services">View all 10 services</Link>
              </Button>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden border border-border">
            {servicesPreview.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <Link href="/services">
                  <div className="bg-card p-6 md:p-8 flex gap-5 items-start hover:bg-secondary transition-colors group h-full">
                    <div className="shrink-0 w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                      <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{service.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/40 shrink-0 mt-1 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-12 md:py-20 bg-secondary border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-14">
            <div className="w-full lg:w-1/2">
              <ScrollReveal direction="right">
                <div className="relative rounded-lg overflow-hidden aspect-[4/3] border border-border">
                  <img src={aboutTeam} alt="Tough Force Security Team" className="w-full h-full object-cover" />
                </div>
              </ScrollReveal>
            </div>
            <div className="w-full lg:w-1/2">
              <ScrollReveal direction="left">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
                  Based in Kenya.<br />Operating nationwide.
                </h2>
                <p className="text-muted-foreground text-base mb-8 leading-relaxed">
                  Tough Force Security is a Kenyan private security firm headquartered at Ibada Plaza, Nairobi. We deploy manned guards, vehicle patrols, and surveillance systems across all 47 counties — with a command center that runs 24 hours a day, every day of the year.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-8 border-t border-border pt-6">
                  {[
                    { value: "15+", label: "Years in operation" },
                    { value: "1,200+", label: "Active personnel" },
                    { value: "47", label: "Counties covered" },
                  ].map((s, i) => (
                    <div key={i}>
                      <div className="text-2xl font-bold text-primary">{s.value}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/about">About the company</Link>
                </Button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Marquee */}
      <section className="py-10 md:py-16 bg-background border-y border-border overflow-hidden">
        <div className="container mx-auto px-4 mb-10 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Trusted Across All Industries</h2>
          </ScrollReveal>
        </div>
        <div className="relative flex overflow-x-hidden">
          <div className="py-4 animate-marquee whitespace-nowrap flex items-center gap-12">
            {[...industries, ...industries].map((ind, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold text-muted-foreground/40 uppercase tracking-widest px-4">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-20 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-2">Testimonials</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4">What Our Clients Say</h3>
            </div>
          </ScrollReveal>

          {testimonials && testimonials.length > 0 ? (
             <div className="overflow-hidden" ref={emblaRef}>
               <div className="flex -ml-4">
                 {testimonials.map((t, i) => (
                   <div key={i} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4">
                     <div className="p-8 rounded-2xl bg-background border border-border h-full flex flex-col justify-between">
                       <p className="text-gray-300 mb-6 italic">"{t.content}"</p>
                       <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl border border-primary/30">
                           {t.clientName.charAt(0)}
                         </div>
                         <div>
                           <h4 className="font-bold text-foreground">{t.clientName}</h4>
                           <p className="text-sm text-muted-foreground">{t.company}</p>
                         </div>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[1,2,3].map((i) => (
                 <div key={i} className="p-8 rounded-2xl bg-background border border-border h-full flex flex-col justify-between">
                   <p className="text-gray-300 mb-6 italic">"Tough Force Security has provided exemplary service. Their guards are professional, vigilant, and highly reliable. Highly recommended."</p>
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl border border-primary/30">
                       C
                     </div>
                     <div>
                       <h4 className="font-bold text-foreground">Corporate Client</h4>
                       <p className="text-sm text-muted-foreground">Nairobi, Kenya</p>
                     </div>
                   </div>
                 </div>
               ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: `url('${heroBg}')` }} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div>
                <h2 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-3">Book a site walkthrough</h2>
                <p className="text-primary-foreground/75 text-base max-w-xl">
                  A Tough Force consultant will visit your premises, assess your risks, and give you a written security proposal — at no charge.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 font-bold px-8 h-12">
                  <Link href="/request-quote">Request a quote</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-8 h-12 bg-transparent">
                  <a href="tel:+254711082124">Call 0711 082 124</a>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
