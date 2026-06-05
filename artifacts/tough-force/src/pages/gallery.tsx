import { PageHeader } from "@/components/layout/PageHeader";
import { useGallery } from "@/lib/use-site-images";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ImageIcon } from "lucide-react";

export default function Gallery() {
  const images = useGallery();

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Gallery"
        description="A look at Tough Force Security in action — personnel, operations, and secured sites."
      />

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          {images.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground text-lg font-medium">No gallery images yet</p>
              <p className="text-muted-foreground/60 text-sm mt-1">Images added via the admin panel will appear here.</p>
            </div>
          ) : (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {images.map((img, i) => (
                <ScrollReveal key={img.id} delay={i * 0.04}>
                  <div className="break-inside-avoid rounded-lg overflow-hidden border border-border bg-card group">
                    <div className="overflow-hidden">
                      <img
                        src={img.url}
                        alt={img.caption || "Gallery image"}
                        className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    {img.caption && (
                      <p className="px-3 py-2 text-xs text-muted-foreground">{img.caption}</p>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
