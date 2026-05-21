import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSubmitCareerApplication } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Briefcase, ArrowRight } from "lucide-react";

const careerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  position: z.string().min(1, "Please select a position"),
  experience: z.string().min(1, "Please select your experience level"),
  message: z.string().min(20, "Please provide a brief cover letter")
});

type CareerFormValues = z.infer<typeof careerSchema>;

const openings = [
  {
    title: "Security Guard",
    type: "Full-Time",
    location: "Nairobi",
    desc: "We are seeking highly disciplined and alert individuals to join our manned guarding division."
  },
  {
    title: "CCTV Operator",
    type: "Full-Time",
    location: "Command Center",
    desc: "Experienced control room operators needed for 24/7 surveillance monitoring."
  },
  {
    title: "Close Protection Officer",
    type: "Contract",
    location: "Nationwide",
    desc: "Elite personnel required for VIP and executive protection details. Advanced training required."
  }
];

export default function Careers() {
  const { toast } = useToast();
  const submitApplication = useSubmitCareerApplication();

  const form = useForm<CareerFormValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      message: ""
    }
  });

  const onSubmit = (data: CareerFormValues) => {
    submitApplication.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Application Submitted",
          description: "Thank you for applying to Tough Force Security. Our recruitment team will review your details.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Submission Failed",
          description: "There was an error submitting your application. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Careers at Tough Force" 
        description="Join an elite team of security professionals dedicated to excellence and integrity."
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-5">
              <ScrollReveal direction="right">
                <h2 className="text-3xl font-bold text-foreground mb-8">Current Openings</h2>
                
                <div className="space-y-6">
                  {openings.map((job, idx) => (
                    <div key={idx} className="bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-colors group">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <Briefcase className="h-5 w-5 text-primary" />
                          <h3 className="font-bold text-lg text-foreground">{job.title}</h3>
                        </div>
                      </div>
                      <div className="flex gap-3 mb-4 text-sm font-medium">
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">{job.type}</span>
                        <span className="bg-secondary text-muted-foreground px-3 py-1 rounded-full border border-border">{job.location}</span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {job.desc}
                      </p>
                      <button 
                        onClick={() => {
                          form.setValue("position", job.title);
                          document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
                      >
                        Apply Now <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7" id="application-form">
              <ScrollReveal direction="left">
                <div className="bg-secondary border border-border p-8 md:p-10 rounded-2xl shadow-xl">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Submit Application</h2>
                  <p className="text-muted-foreground mb-8">Fill out your details below to apply for a position. No CV upload required at this stage.</p>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@example.com" {...field} className="bg-background border-input" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="position"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Position Applying For *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-background border-input">
                                    <SelectValue placeholder="Select a role" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Security Guard">Security Guard</SelectItem>
                                  <SelectItem value="CCTV Operator">CCTV Operator</SelectItem>
                                  <SelectItem value="Close Protection Officer">Close Protection Officer</SelectItem>
                                  <SelectItem value="Control Room Staff">Control Room Staff</SelectItem>
                                  <SelectItem value="Management/Admin">Management/Admin</SelectItem>
                                  <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="experience"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Years of Experience *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-background border-input">
                                    <SelectValue placeholder="Select experience" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="None">No Experience</SelectItem>
                                  <SelectItem value="1-2">1-2 Years</SelectItem>
                                  <SelectItem value="3-5">3-5 Years</SelectItem>
                                  <SelectItem value="5+">5+ Years</SelectItem>
                                  <SelectItem value="Military/Police">Ex-Military/Police</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cover Letter / Brief Profile *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your background, training, and why you want to work for Tough Force Security..." 
                                className="min-h-[150px] bg-background border-input resize-none" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
                        disabled={submitApplication.isPending}
                      >
                        {submitApplication.isPending ? "Submitting..." : "Submit Application"}
                      </Button>
                    </form>
                  </Form>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
