import { ReactNode } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="relative py-10 md:py-16 bg-background overflow-hidden flex items-center border-b border-border">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              {description}
            </p>
          )}
          {children}
        </ScrollReveal>
      </div>
    </div>
  );
}
