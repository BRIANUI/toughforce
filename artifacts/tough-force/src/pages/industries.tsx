import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Landmark, GraduationCap, Hospital, Warehouse, Briefcase, HardHat, Hotel, Map, Building, ShoppingCart } from "lucide-react";

export default function Industries() {
  const industries = [
    { title: "Banks & Financial", icon: Landmark, desc: "High-level security, access control, and armed response for financial institutions protecting sensitive assets." },
    { title: "Schools & Education", icon: GraduationCap, desc: "Safe learning environments with controlled access and vigilant personnel trained to interact with students." },
    { title: "Hospitals & Healthcare", icon: Hospital, desc: "Securing medical facilities, managing agitated visitors, and protecting expensive equipment and pharmaceuticals." },
    { title: "Warehouses & Logistics", icon: Warehouse, desc: "Preventing shrinkage, monitoring loading docks, and securing vast perimeters with patrols and CCTV." },
    { title: "Corporate Offices", icon: Briefcase, desc: "Professional front-of-house security that blends seamlessly into your corporate culture while maintaining safety." },
    { title: "Construction Sites", icon: HardHat, desc: "Deterring theft of materials and machinery with robust perimeter security and 24/7 on-site guards." },
    { title: "Hotels & Hospitality", icon: Hotel, desc: "Discreet security solutions that ensure guest safety without compromising the luxury experience." },
    { title: "Residential Estates", icon: Map, desc: "Gatehouse management, regular patrols, and quick response to protect homes and families." },
    { title: "Government Institutions", icon: Building, desc: "Stringent security protocols and highly vetted personnel for critical public sector infrastructure." },
    { title: "Retail Businesses", icon: ShoppingCart, desc: "Loss prevention, crowd control, and secure cash-in-transit coordination for stores and malls." }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Industries Served" 
        description="Tailored security solutions across diverse sectors, understanding the unique risks and requirements of each."
      />

      <section className="py-12 md:py-20 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={i} delay={i * 0.05} direction="up">
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 h-full group">
                  <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors">
                    <ind.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{ind.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
