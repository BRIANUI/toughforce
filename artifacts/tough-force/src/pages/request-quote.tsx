import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSubmitQuote } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation } from "wouter";

const servicesList = [
  "Manned Guarding",
  "CCTV Installation",
  "Alarm Response",
  "Corporate Security",
  "Residential Security",
  "Mobile Patrol",
  "Event Security",
  "VIP Protection",
  "Access Control",
  "Security Consultancy"
];

const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  serviceNeeded: z.string().min(1, "Please select a service"),
  location: z.string().min(2, "Location is required"),
  budget: z.string().optional(),
  message: z.string().min(10, "Please provide more details about your requirements")
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export default function RequestQuote() {
  const { toast } = useToast();
  const submitQuote = useSubmitQuote();
  const [location] = useLocation();

  // Try to parse service from URL query param if present
  const searchParams = new URLSearchParams(window.location.search);
  const defaultService = searchParams.get('service') || "";

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      serviceNeeded: defaultService,
      location: "",
      budget: "",
      message: ""
    }
  });

  const onSubmit = (data: QuoteFormValues) => {
    submitQuote.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Quote Request Received",
          description: "Our security consultants will review your requirements and contact you shortly.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Submission Failed",
          description: "There was an error submitting your request. Please try again or contact us directly.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Request a Quote" 
        description="Get a customized security proposal tailored to your specific needs and environment."
      />

      <section className="py-10 md:py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal>
            <div className="bg-card border border-border p-8 md:p-12 rounded-2xl relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-10">
                <div className="mb-10 text-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Security Assessment Form</h2>
                  <p className="text-muted-foreground">Fill out the form below and a Tough Force security consultant will provide a comprehensive assessment and quote.</p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    
                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold border-b border-border pb-2">1. Contact Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} className="bg-background border-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="company"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company / Organization *</FormLabel>
                              <FormControl>
                                <Input placeholder="Acme Corp" {...field} className="bg-background border-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@company.com" {...field} className="bg-background border-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number *</FormLabel>
                              <FormControl>
                                <Input placeholder="0712 345 678" {...field} className="bg-background border-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold border-b border-border pb-2 mt-8">2. Security Requirements</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="serviceNeeded"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Primary Service Needed *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-background border-input">
                                    <SelectValue placeholder="Select a service" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {servicesList.map((service) => (
                                    <SelectItem key={service} value={service}>{service}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="location"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Site Location / County *</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., Nairobi CBD" {...field} className="bg-background border-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem className="md:col-span-2">
                              <FormLabel>Estimated Budget Range (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., KES 50,000 - 100,000 per month" {...field} className="bg-background border-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem className="md:col-span-2">
                              <FormLabel>Project Details *</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Please describe your security needs, facility size, schedule requirements, and any specific threats or concerns..." 
                                  className="min-h-[150px] bg-background border-input resize-none" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 text-lg mt-8"
                      disabled={submitQuote.isPending}
                    >
                      {submitQuote.isPending ? "Submitting Request..." : "Submit Quote Request"}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
