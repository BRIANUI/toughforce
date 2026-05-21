import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.003 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.347.643 4.543 1.76 6.432L2.667 29.333l7.104-1.733A13.26 13.26 0 0 0 16.003 29.333C23.363 29.333 29.333 23.363 29.333 16S23.363 2.667 16.003 2.667zm0 2.4c5.983 0 10.93 4.947 10.93 10.933 0 5.983-4.947 10.933-10.93 10.933a10.88 10.88 0 0 1-5.573-1.527l-.4-.24-4.213 1.027 1.067-4.08-.267-.427A10.88 10.88 0 0 1 5.07 16c0-5.987 4.947-10.933 10.933-10.933zm-3.2 5.333c-.267 0-.693.107-.96.373-.267.267-1.013.987-1.013 2.4 0 1.413 1.04 2.773 1.173 2.96.133.187 2.027 3.2 4.96 4.347 2.453.96 2.933.773 3.467.72.533-.053 1.733-.707 1.973-1.387.24-.68.24-1.253.173-1.387-.067-.133-.267-.213-.56-.347-.293-.133-1.733-.853-2-.947-.267-.093-.453-.133-.64.133-.187.267-.72.947-.88 1.133-.16.187-.32.213-.613.08-.293-.133-1.227-.453-2.347-1.44-.867-.773-1.453-1.72-1.627-2.013-.173-.293-.013-.44.133-.587.133-.133.293-.347.44-.52.147-.173.2-.293.307-.493.107-.2.053-.373-.027-.52-.08-.147-.64-1.573-.88-2.147-.227-.547-.467-.453-.64-.453h-.54z" />
    </svg>
  );
}

export function FloatingElements() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href="https://wa.me/254737739547"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-transform hover:scale-110"
        style={{ backgroundColor: "#25D366" }}
      >
        <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ backgroundColor: "#25D366" }} />
        <WhatsAppIcon className="h-8 w-8 text-white relative z-10" />
      </a>

      {isVisible && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className="rounded-full shadow-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
}
