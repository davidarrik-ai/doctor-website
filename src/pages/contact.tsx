import { Layout } from "@/components/Layout";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MapPin, Phone, Clock, ShieldCheck, Instagram, Linkedin, Facebook, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Please briefly describe your inquiry")
});

const SERVICES = [
  "Hair Transplant (FUE/FUT)",
  "PRP for Hair Fall",
  "Microneedling with PRP",
  "Facelift Surgery",
  "Eyelid Lift Surgery",
  "Botox Injections",
  "Dermal Fillers",
  "Liposuction",
  "Tummy Tuck",
  "Breast Surgery",
  "Burn Surgery & Reconstruction",
  "Reconstructive Surgery",
  "Hymenoplasty",
  "Vaginoplasty",
  "Other Private Procedures"
];

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Chenab+Hospital,+Chungi+No+1,+Jamilabad+Colony,+Multan,+Pakistan&output=embed";

const MAPS_LINK = "https://maps.app.goo.gl/TNpZLTxi7VGKos5X8";

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      service: "",
      message: ""
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Request Sent Confidentially",
      description: "Our team will contact you shortly to schedule your appointment.",
    });
    form.reset();
  }

  return (
    <Layout>
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground">
              Schedule your private consultation. We handle all inquiries with the strictest confidentiality.
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full -z-10 hidden lg:block"></div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            
            {/* Form Column */}
            <div className="w-full lg:w-7/12">
              <div className="bg-white rounded-3xl shadow-xl border border-border/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent"></div>
                
                <h2 className="text-2xl font-serif font-bold text-primary mb-8">Request a Consultation</h2>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-primary font-medium">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-secondary/50 border-transparent focus-visible:ring-accent" {...field} />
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
                            <FormLabel className="text-primary font-medium">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="0331 2050066" className="bg-secondary/50 border-transparent focus-visible:ring-accent" {...field} />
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
                          <FormLabel className="text-primary font-medium">Email Address (Optional)</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" className="bg-secondary/50 border-transparent focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary font-medium">Procedure of Interest</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-secondary/50 border-transparent focus:ring-accent">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {SERVICES.map((s) => (
                                <SelectItem key={s} value={s}>{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary font-medium">Brief Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please share any specific concerns or goals..." 
                              className="min-h-[120px] bg-secondary/50 border-transparent focus-visible:ring-accent resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full rounded-full bg-primary hover:bg-primary/90 text-white h-14 text-lg mt-4 shadow-md">
                      Submit Request
                    </Button>
                  </form>
                </Form>
                
                <div className="mt-8 flex items-center justify-center p-4 bg-secondary rounded-xl text-primary text-sm font-medium">
                  <ShieldCheck className="w-5 h-5 text-accent mr-2 shrink-0" />
                  Your information is completely confidential.
                </div>
              </div>
            </div>

            {/* Info Column */}
            <div className="w-full lg:w-5/12 space-y-10 lg:pl-8">
              <div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-6">Clinic Details</h3>
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent shrink-0 mr-4">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">Address</h4>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        Chenab Hospital, Chungi No.1,<br/>
                        Jamilabad Colony, Multan, 60000
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent shrink-0 mr-4">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">Phone</h4>
                      <a href="tel:+923312050066" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                        0331 2050066
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent shrink-0 mr-4">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">Consultation Hours</h4>
                      <p className="text-muted-foreground text-sm">Mon - Sat: 10:00 AM - 7:00 PM</p>
                      <p className="text-muted-foreground text-sm">Sunday: Closed</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-6">Connect With Us</h3>
                <div className="flex space-x-4">
                  <a href="https://www.instagram.com/drwaqasjaved/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-sm">
                    <Instagram size={20} />
                  </a>
                  <a href="https://pk.linkedin.com/in/dr-muhammad-waqas-javed-a3459421b" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-sm">
                    <Linkedin size={20} />
                  </a>
                  <a href="https://www.facebook.com/drwaqasjaved/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-sm">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div>
                <h3 className="text-xl font-serif font-bold text-primary mb-4">Find Us</h3>
                <div className="rounded-2xl overflow-hidden shadow-md border border-border" style={{ height: "280px" }}>
                  <iframe
                    title="Chenab Hospital Multan Location"
                    src={MAPS_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-3 text-accent hover:text-primary transition-colors text-sm font-medium"
                >
                  <ExternalLink size={14} className="mr-1.5" />
                  Open in Google Maps
                </a>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </Layout>
  );
}
