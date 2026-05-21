import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useGetFaqs, getGetFaqsQueryKey } from "@workspace/api-client-react";
import { ShieldQuestion } from "lucide-react";

export default function FAQ() {
  const { data: faqs } = useGetFaqs({ query: { queryKey: getGetFaqsQueryKey() } });

  // Group FAQs by category
  const groupedFaqs = faqs?.reduce((acc, faq) => {
    const cat = faq.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(faq);
    return acc;
  }, {} as Record<string, typeof faqs>) || {};

  const categories = Object.keys(groupedFaqs);

  // Fallback data if API is empty/failing
  const fallbackFaqs = [
    {
      category: "Services and Coverage",
      questions: [
        { q: "What areas do you cover?", a: "We provide nationwide coverage across all 47 counties in Kenya, with rapid response teams stationed in major urban centers." },
        { q: "Do you offer temporary event security?", a: "Yes, we provide short-term security deployments for corporate events, concerts, exhibitions, and private functions." }
      ]
    },
    {
      category: "Personnel Qualifications",
      questions: [
        { q: "How are your security guards trained?", a: "All our personnel undergo rigorous background checks, physical fitness tests, and specialized training covering threat detection, emergency response, and customer service." },
        { q: "Are your guards armed?", a: "We provide both armed and unarmed security personnel depending on the specific risk assessment and client requirements, in strict compliance with Kenyan law." }
      ]
    },
    {
      category: "Emergency Response",
      questions: [
        { q: "What is your average response time?", a: "Our average response time for alarm triggers in urban areas is under 7 minutes, facilitated by our distributed mobile patrol units." },
        { q: "Do you operate 24/7?", a: "Yes, our command center, mobile patrols, and emergency response teams operate 24 hours a day, 365 days a year." }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Frequently Asked Questions" 
        description="Find answers to common questions about our security services, operations, and policies."
      />

      <section className="py-10 md:py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          {categories.length > 0 ? (
            categories.map((category, idx) => (
              <ScrollReveal key={category} delay={idx * 0.1} className="mb-12">
                <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                  <ShieldQuestion className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">{category}</h2>
                </div>
                <Accordion type="multiple" className="w-full space-y-4">
                  {groupedFaqs[category].map((faq) => (
                    <AccordionItem key={faq.id} value={`item-${faq.id}`} className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-primary/50 transition-colors">
                      <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-4">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6 pt-2">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollReveal>
            ))
          ) : (
            fallbackFaqs.map((cat, idx) => (
              <ScrollReveal key={cat.category} delay={idx * 0.1} className="mb-12">
                <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                  <ShieldQuestion className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">{cat.category}</h2>
                </div>
                <Accordion type="multiple" className="w-full space-y-4">
                  {cat.questions.map((faq, fIdx) => (
                    <AccordionItem key={fIdx} value={`item-${idx}-${fIdx}`} className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-primary/50 transition-colors">
                      <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-4">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6 pt-2">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollReveal>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
