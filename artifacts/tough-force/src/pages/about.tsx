import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CheckCircle2, Target, Eye, ShieldCheck, HeartHandshake, Zap, Users } from "lucide-react";
import { useSiteImage } from "@/lib/use-site-images";

export default function About() {
  const aboutTeam = useSiteImage("about_team");
  const values = [
    { title: "Integrity", icon: ShieldCheck, desc: "We act with honesty and adhere to the highest standards of moral and ethical values." },
    { title: "Teamwork", icon: Users, desc: "We collaborate seamlessly to deliver superior security solutions." },
    { title: "Innovation", icon: Zap, desc: "We continuously adopt new technologies and methods to enhance security." },
    { title: "Client Centric", icon: Target, desc: "We put our clients' needs first in everything we do." },
    { title: "Passion For Excellence", icon: HeartHandshake, desc: "We are committed to delivering the highest quality service." },
    { title: "Quality Partnerships", icon: CheckCircle2, desc: "We build strong, enduring relationships with our clients." },
    { title: "Environmental Responsibility", icon: Eye, desc: "We conduct our operations with respect for the environment." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="About Us" 
        description="Discover the story, mission, and values behind Tough Force Security."
      />

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-16">
            <div className="w-full lg:w-1/2">
              <ScrollReveal direction="right">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-border p-2 bg-card">
                  <div className="w-full h-full rounded-xl overflow-hidden relative">
                    <img src={aboutTeam} alt="Professional Security Team" className="w-full h-full object-cover" />
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="w-full lg:w-1/2">
              <ScrollReveal direction="left">
                <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-2">Company Overview</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Elite Security Services Built on Trust
                </h3>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    Tough Force Security is a professional private security company committed to delivering reliable, customized and high-quality security solutions across Kenya. 
                  </p>
                  <p>
                    We combine highly trained personnel, modern technology and customer-focused service to create safer businesses, communities and lives. Our rigorous vetting process and continuous training programs ensure that our officers are prepared for any situation.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-secondary border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0.1}>
              <div className="p-6 md:p-10 rounded-2xl bg-card border border-border h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <Target className="h-10 w-10 md:h-12 md:w-12 text-primary mb-4 md:mb-6" />
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  "To exceed our clients' specific and customized security needs by delivering the highest quality professional private security services based on trust and confidence."
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="p-6 md:p-10 rounded-2xl bg-card border border-border h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <Eye className="h-10 w-10 md:h-12 md:w-12 text-primary mb-4 md:mb-6" />
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  "To be the most sought-after private security company in the region driven by values and by exceeding our customers' expectations and strengthening client-agency partnerships."
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-2">Core Values</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4">The Principles That Guide Us</h3>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction="up">
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
                    <val.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2">{val.title}</h4>
                  <p className="text-sm text-muted-foreground">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
