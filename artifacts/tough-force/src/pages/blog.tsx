import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { FileText } from "lucide-react";

export default function Blog() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Security Insights Blog" 
        description="Expert analysis, security tips, and industry news from Tough Force Security."
      />

      <section className="py-32 bg-background flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="inline-flex w-24 h-24 rounded-full bg-secondary border border-border items-center justify-center mb-8">
              <FileText className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Coming Soon</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our team of security experts is busy preparing high-quality articles, risk assessment guides, and security updates. Check back soon!
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
