import { Link } from "wouter";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-[80vh] items-center justify-center bg-background text-center px-4">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-[50px] rounded-full" />
        <ShieldAlert className="h-32 w-32 text-primary relative z-10" />
      </div>
      
      <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">Sector Not Found</h2>
      
      <p className="text-muted-foreground text-lg max-w-md mx-auto mb-10">
        The perimeter you are trying to access does not exist or has been relocated. Return to the secure zone.
      </p>
      
      <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 h-14">
        <Link href="/">Return to Base</Link>
      </Button>
    </div>
  );
}
