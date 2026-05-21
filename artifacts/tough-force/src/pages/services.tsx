import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Search, BellRing, Building2, Home, Car, CalendarDays, UserCheck, Lock, Lightbulb } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Manned Guarding",
      desc: "Highly trained, vetted, and professional security personnel for on-site protection, access control, and rapid incident response.",
      icon: Shield,
      image: "/images/service-manned-guarding.png"
    },
    {
      title: "CCTV Installation",
      desc: "State-of-the-art surveillance systems with 24/7 remote monitoring, high-definition recording, and intelligent analytics.",
      icon: Search,
      image: "/images/service-cctv.png"
    },
    {
      title: "Alarm Response",
      desc: "Rapid deployment of tactical response teams triggered by automated alarm systems to secure your premises immediately.",
      icon: BellRing,
      image: null
    },
    {
      title: "Corporate Security",
      desc: "Premium security solutions tailored for corporate environments, ensuring the safety of executives, employees, and physical assets.",
      icon: Building2,
      image: "/images/service-corporate.png"
    },
    {
      title: "Residential Security",
      desc: "Comprehensive protection for private residences, estates, and gated communities with polite yet firm security officers.",
      icon: Home,
      image: null
    },
    {
      title: "Mobile Patrol",
      desc: "Randomized and scheduled vehicle patrols by trained personnel to deter criminal activity across large facilities or multiple sites.",
      icon: Car,
      image: null
    },
    {
      title: "Event Security",
      desc: "Specialized crowd control, VIP management, and perimeter security for corporate events, concerts, and private functions.",
      icon: CalendarDays,
      image: null
    },
    {
      title: "VIP Protection",
      desc: "Discreet, highly skilled close protection officers providing dedicated personal security for high-profile individuals.",
      icon: UserCheck,
      image: "/images/service-vip.png"
    },
    {
      title: "Access Control",
      desc: "Advanced biometric and card-based electronic access control systems to restrict and monitor movement within your facility.",
      icon: Lock,
      image: null
    },
    {
      title: "Security Consultancy",
      desc: "Expert risk assessments, vulnerability audits, and strategic security planning to fortify your organization's defenses.",
      icon: Lightbulb,
      image: null
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Our Services" 
        description="Comprehensive, customized security solutions designed to protect your assets, personnel, and peace of mind."
      />

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 0.1} direction="up">
                <div className="group rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden h-full flex flex-col relative">
                  {service.image ? (
                    <div className="h-48 overflow-hidden relative">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    </div>
                  ) : (
                    <div className="h-2" /> /* Spacer if no image */
                  )}
                  
                  <div className="p-8 flex-1 flex flex-col relative z-10">
                    <div className={`w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors ${service.image ? '-mt-16' : ''}`}>
                      <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                      {service.desc}
                    </p>
                    
                    <Button asChild variant="outline" className="w-full border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                      <Link href={`/request-quote?service=${encodeURIComponent(service.title)}`}>Request this Service</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-10 md:py-16 bg-secondary border-y border-border">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Need a custom security plan?</h2>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8">
              <Link href="/contact">Speak with a Security Consultant</Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
