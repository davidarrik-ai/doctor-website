import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Scissors,
  Syringe,
  Sparkles,
  Droplet,
  HeartPulse,
  Activity,
  Award,
  ShieldCheck,
  Building2,
  Users,
  Star,
  ArrowRight
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import doctorPortrait from "@assets/doctor-portrait.png";

const REAL_TESTIMONIALS = [
  {
    name: "Sumbal Khan",
    procedure: "Cosmetic Surgery",
    quote: "Dr. M. Waqas Javed and his team are outstanding! I was comfortable and felt I was in excellent care throughout my procedure. I feel great! Dr. M. Waqas Javed is a kind, gentle, and gifted man. His team are so good at what they do."
  },
  {
    name: "Khuram Malik",
    procedure: "PRP Therapy",
    quote: "Dr. Waqas is a great human being and a very professional practitioner. My PRP experience went amazing with him and I have started to see incredible results already. God bless."
  },
  {
    name: "Abdullah Baig",
    procedure: "Cosmetic Procedure",
    quote: "Very experienced and professional. Addressed all my concerns and made sure that I was comfortable. I'm satisfied with the results."
  }
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-white to-secondary overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-primary/5 px-4 py-2 rounded-full text-primary text-sm font-medium mb-2">
                <Award size={16} className="text-accent" />
                <span>Board-Certified Plastic Surgeon</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-[1.1] text-balance">
                Expert Plastic & Cosmetic Surgery in Multan
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Enhance your natural beauty with confidential, compassionate care. 
                State-of-the-art procedures tailored to your unique goals.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto rounded-full bg-accent hover:bg-accent/90 text-white text-lg h-14 px-8 shadow-lg shadow-accent/20">
                    Book a Consultation
                  </Button>
                </Link>
                <a href="tel:+923312050066" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto rounded-full border-primary text-primary hover:bg-primary hover:text-white text-lg h-14 px-8 transition-colors">
                    Call Now: 0331 2050066
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 relative">
              <div className="aspect-[3/4] w-full max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-2xl relative">
                <img
                  src={doctorPortrait}
                  alt="Dr. M. Waqas Javed — Plastic & Cosmetic Surgeon, Multan"
                  className="object-cover w-full h-full"
                />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-full -z-10 blur-2xl"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full -z-10 blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">Our Premium Services</h2>
            <p className="text-muted-foreground text-lg">
              Specialized procedures delivered with surgical precision and an artist's touch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Scissors className="w-8 h-8 text-accent" />, title: "Hair Transplant", desc: "Advanced FUE/FUT techniques for natural-looking, permanent hair restoration." },
              { icon: <Droplet className="w-8 h-8 text-accent" />, title: "PRP for Hair", desc: "Stimulate hair growth using your body's own platelet-rich plasma." },
              { icon: <Sparkles className="w-8 h-8 text-accent" />, title: "Facelift", desc: "Turn back the clock with expert rhytidectomy for a youthful appearance." },
              { icon: <Activity className="w-8 h-8 text-accent" />, title: "Liposuction", desc: "Targeted fat removal to sculpt and contour your ideal body shape." },
              { icon: <Syringe className="w-8 h-8 text-accent" />, title: "Botox & Fillers", desc: "Non-surgical rejuvenation to smooth wrinkles and restore volume." },
              { icon: <HeartPulse className="w-8 h-8 text-accent" />, title: "Reconstructive Surgery", desc: "Restoring form and function with compassionate, expert care." },
            ].map((service, i) => (
              <div key={i} className="group bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl hover:border-accent/20 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">{service.desc}</p>
                <Link href="/services" className="inline-flex items-center text-accent font-medium hover:text-primary transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" className="rounded-full border-primary/20 text-primary hover:bg-primary hover:text-white px-8 py-6 text-base">
                View All Procedures
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center text-accent">
                <Award size={32} />
              </div>
              <h3 className="font-serif font-bold text-xl text-primary">Board-Certified Surgeon</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Extensive training and verified credentials for your peace of mind.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center text-accent">
                <ShieldCheck size={32} />
              </div>
              <h3 className="font-serif font-bold text-xl text-primary">Private & Confidential</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Absolute discretion guaranteed throughout your journey with us.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center text-accent">
                <Building2 size={32} />
              </div>
              <h3 className="font-serif font-bold text-xl text-primary">Modern Facility</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Operating in Multan's premier clinical environments for optimal safety.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center text-accent">
                <Users size={32} />
              </div>
              <h3 className="font-serif font-bold text-xl text-primary">Personalized Plans</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Every treatment is tailored to your specific anatomy and goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Strip */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-6 opacity-80" />
          <p className="text-xl md:text-2xl font-serif leading-relaxed text-white/90">
            "Your privacy and confidentiality are our highest priority. All consultations and procedures are handled with complete discretion."
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">Patient Experiences</h2>
            <p className="text-muted-foreground text-lg">
              Real words from patients who have trusted Dr. Waqas with their care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REAL_TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-secondary/30 p-8 rounded-2xl relative">
                <div className="flex text-amber-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                </div>
                <p className="text-primary/80 italic mb-8 leading-relaxed relative z-10">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between border-t border-border pt-6">
                  <div className="font-medium text-primary">{t.name}</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{t.procedure}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/testimonials" className="text-accent font-medium hover:text-primary transition-colors">
              Read More Reviews &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">Frequently Asked Questions</h2>
          </div>
          
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-border/50">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent">Are your procedures safe?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Yes, patient safety is our paramount concern. All surgical and non-surgical procedures are performed in state-of-the-art facilities following strict international medical protocols and hygiene standards.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent">Is my information kept private?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Absolutely. We adhere to strict medical confidentiality. Your identity, consultation details, and procedure records are kept entirely secure and are never shared without your explicit written consent.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent">How do I book a consultation?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  You can book a consultation by calling our clinic at 0331 2050066, or by filling out the confidential online form on our Contact page. Our staff will get back to you promptly to arrange a suitable time.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent">Do you offer non-surgical treatments?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Yes, we offer a comprehensive range of non-surgical treatments including Botox, dermal fillers, and PRP therapies for hair and skin rejuvenation.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent">Where is your clinic located?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Dr. Waqas operates at Chenab Hospital, located at Chungi No.1, Jamilabad Colony, Multan. The facility provides a discreet and premium environment for all our patients.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Latest Insights</h2>
              <p className="text-muted-foreground text-lg">
                Expert knowledge and guides on aesthetic procedures.
              </p>
            </div>
            <Link href="/blog">
              <Button variant="ghost" className="text-primary hover:text-accent group">
                View All Articles <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { tag: "Hair", title: "Hair Transplant in Multan: What to Expect", excerpt: "A comprehensive guide to preparing for and recovering from your hair restoration procedure." },
              { tag: "Hair", title: "PRP for Hair Fall: Is It Right for You?", excerpt: "Exploring the benefits of Platelet-Rich Plasma therapy for treating hair thinning and loss." },
              { tag: "Face", title: "Botox vs Fillers: Key Differences Explained", excerpt: "Understanding which non-surgical treatment is best suited for your specific aesthetic goals." },
            ].map((post, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-gradient-to-tr from-accent/20 to-primary/10">
                  <div className="w-full h-full flex items-center justify-center text-accent/50 font-medium">Article Image</div>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="text-primary font-medium text-sm inline-flex items-center group-hover:text-accent transition-colors">
                  Read More <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-accent text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 text-balance max-w-3xl mx-auto">
            Ready to Take the Next Step? Book Your Private Consultation Today.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto rounded-full bg-white text-accent hover:bg-white/90 text-lg h-14 px-8 font-semibold">
                Book Consultation
              </Button>
            </Link>
            <a href="tel:+923312050066" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto rounded-full border-white text-white hover:bg-white/10 text-lg h-14 px-8">
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
