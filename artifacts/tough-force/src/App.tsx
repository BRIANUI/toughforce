import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingElements } from "@/components/layout/FloatingElements";

import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Industries from "@/pages/industries";
import FAQ from "@/pages/faq";
import Contact from "@/pages/contact";
import RequestQuote from "@/pages/request-quote";
import Gallery from "@/pages/gallery";
import AdminPage from "@/pages/admin/index";

const queryClient = new QueryClient();

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground font-sans">
      <Navbar />
      <main className="flex-1 w-full">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/industries" component={Industries} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/faq" component={FAQ} />
          <Route path="/contact" component={Contact} />
          <Route path="/request-quote" component={RequestQuote} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingElements />
    </div>
  );
}

function RootRouter() {
  const [location] = useLocation();
  if (location === "/admin" || location.startsWith("/admin/")) {
    return <AdminPage />;
  }
  return <MainLayout />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <RootRouter />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
