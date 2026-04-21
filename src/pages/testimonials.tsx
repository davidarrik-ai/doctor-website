import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";

const REAL_TESTIMONIALS = [
  {
    name: "Sumbal Khan",
    procedure: "Cosmetic Surgery",
    quote: "Dr. M. Waqas Javed and his team are outstanding! I was comfortable and felt I was in excellent care throughout my procedure. I feel great! Dr. M. Waqas Javed is a kind, gentle, and gifted man. His team are so good at what they do."
  },
  {
    name: "Irfan Basheer",
    procedure: "Burn & Scar Treatment",
    quote: "I always get best and safe opinion and management from Dr. Waqas Javed, Plastic and Cosmetic Surgeon. I had very good feedback from patients referred with complaints of burns and scars from old wounds. Highly recommended."
  },
  {
    name: "Abdullah Baig",
    procedure: "Cosmetic Procedure",
    quote: "Very experienced and professional. Addressed all my concerns and made sure that I was comfortable. I'm satisfied with the results."
  },
  {
    name: "Khuram Malik",
    procedure: "PRP Therapy",
    quote: "Dr. Waqas is a great human being and a very professional practitioner. My PRP experience went amazing with him and I have started to see incredible results already. God bless."
  }
];

export default function Testimonials() {
  return (
    <Layout>
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Patient Experiences</h1>
            <p className="text-lg text-muted-foreground">
              Real words from patients who have trusted Dr. Waqas with their care. 
              Names shared with patient consent.
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {REAL_TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white border border-border p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow relative mt-6">
                <div className="absolute -top-6 left-8 bg-accent w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md">
                  <Quote size={20} fill="currentColor" />
                </div>
                <div className="flex text-amber-400 mb-6 pt-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-muted-foreground italic mb-8 leading-relaxed text-sm md:text-base">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between border-t border-border/50 pt-4">
                  <div className="font-serif font-bold text-primary text-lg">{t.name}</div>
                  <div className="text-xs text-accent font-semibold uppercase tracking-wider">{t.procedure}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-20 text-center bg-secondary/50 rounded-3xl p-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">Begin Your Own Journey</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Experience the highest standard of aesthetic care in a completely private environment.
            </p>
            <Link href="/contact">
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-14 text-lg">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
