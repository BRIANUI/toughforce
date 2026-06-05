import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Search, BellRing, Building2, Home, Car, CalendarDays, UserCheck, Lock, Lightbulb, ChevronRight } from "lucide-react";
import { useSiteImage } from "@/lib/use-site-images";

const featuredBase = [
  {
    title: "Manned Guarding",
    desc: "Uniformed, vetted security officers deployed at your site for access control, perimeter checks, and rapid incident response. Officers are trained in first aid, conflict de-escalation, and emergency procedures.",
    icon: Shield,
    imageKey: "service_manned_guarding" as const,
  },
  {
    title: "Corporate Security",
    desc: "Front-of-house security that integrates with your corporate culture. Covers executive protection, visitor management, and internal asset security — presented professionally at all times.",
    icon: Building2,
    imageKey: "service_corporate" as const,
  },
  {
    title: "VIP Protection",
    desc: "Close-protection officers for high-profile individuals, executives, and dignitaries. Includes advance reconnaissance, secure transport coordination, and discreet personal escort.",
    icon: UserCheck,
    imageKey: "service_vip" as const,
  },
];

const standard = [
  {
    title: "CCTV Installation & Monitoring",
    desc: "HD camera systems installed, configured, and monitored remotely. Includes NVR storage, mobile viewing access, and regular maintenance.",
    icon: Search,
  },
  {
    title: "Alarm Response",
    desc: "Tactical response teams dispatched within minutes of an alarm trigger. Average urban response time under 7 minutes.",
    icon: BellRing,
  },
  {
    title: "Residential Security",
    desc: "Gate management, regular interior and perimeter patrols, and resident access control for private homes and gated estates.",
    icon: Home,
  },
  {
    title: "Mobile Patrol",
    desc: "Scheduled and randomised vehicle patrols across large campuses or multi-site facilities to deter and detect criminal activity.",
    icon: Car,
  },
  {
    title: "Event Security",
    desc: "Crowd management, VIP lane control, and perimeter security for corporate events, conferences, concerts, and private functions.",
    icon: CalendarDays,
  },
  {
    title: "Access Control Systems",
    desc: "Biometric fingerprint readers, keycard systems, and turnstile installation to restrict and log movement within your facility.",
    icon: Lock,
  },
  {
    title: "Security Consultancy",
    desc: "Site risk assessments, vulnerability audits, and written security plans from experienced advisors — no obligation to contract guards.",
    icon: Lightbulb,
  },
];

export default function Services() {
  const img0 = useSiteImage("service_manned_guarding");
  const img1 = useSiteImage("service_corporate");
  const img2 = useSiteImage("service_vip");
  const featuredImages = [img0, img1, img2];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Our Services"
        description="Physical security, surveillance, and advisory services — deployed across Kenya."
      />

      {/* Featured services */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBase.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.08} direction="up">
                <div className="group rounded-lg bg-card border border-border overflow-hidden h-full flex flex-col hover:border-primary/40 transition-colors">
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={featuredImages[i]}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <service.icon className="h-5 w-5 text-primary shrink-0" />
                      <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">{service.desc}</p>
                    <Button asChild variant="outline" size="sm" className="w-full border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                      <Link href={`/request-quote?service=${encodeURIComponent(service.title)}`}>
                        Request this service
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standard services — list style */}
      <section className="pb-12 md:pb-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-xl font-bold text-foreground mb-1">Additional services</h2>
            <p className="text-muted-foreground text-sm mb-8">All services available as standalone or bundled contracts.</p>
          </ScrollReveal>
          <div className="border border-border rounded-lg overflow-hidden divide-y divide-border">
            {standard.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.04}>
                <Link href={`/request-quote?service=${encodeURIComponent(service.title)}`}>
                  <div className="flex items-start gap-5 px-6 py-5 bg-card hover:bg-secondary transition-colors group">
                    <div className="w-9 h-9 rounded-md bg-background border border-border flex items-center justify-center shrink-0 mt-0.5 group-hover:border-primary/50 transition-colors">
                      <service.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground mb-0.5 group-hover:text-primary transition-colors">{service.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/30 shrink-0 mt-1 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 md:py-14 bg-secondary border-t border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-1">Not sure what you need?</h2>
                <p className="text-muted-foreground text-sm">A consultant will assess your site and recommend the right cover — free of charge.</p>
              </div>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shrink-0">
                <Link href="/contact">Speak with a consultant</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
