import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Award, ShieldCheck, Heart, Star, Sparkles, Building2 } from "lucide-react";
import doctorPortrait from "@assets/doctor-portrait.png";

export default function About() {
  return (
    <Layout>
      <div className="pt-32 pb-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">About Dr. M. Waqas Javed</h1>
            <p className="text-lg text-muted-foreground">
              Committed to excellence, driven by compassion, and dedicated to your absolute privacy.
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Doctor Portrait */}
            <div className="w-full lg:w-5/12">
              <div className="aspect-[3/4] w-full rounded-[2rem] overflow-hidden shadow-2xl relative">
                <img
                  src={doctorPortrait}
                  alt="Dr. M. Waqas Javed — Plastic & Cosmetic Surgeon, Chenab Hospital Multan"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow">
                    <p className="font-serif font-bold text-primary text-lg">Dr. M. Waqas Javed</p>
                    <p className="text-accent text-sm font-medium">Plastic & Cosmetic Surgeon</p>
                    <p className="text-muted-foreground text-xs mt-1">Chenab Hospital, Multan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="w-full lg:w-7/12 space-y-6">
              <h2 className="text-3xl font-serif font-bold text-primary">A Patient-First Philosophy</h2>
              <div className="prose prose-lg text-muted-foreground prose-p:leading-relaxed">
                <p>
                  Dr. M. Waqas Javed is a board-certified plastic and cosmetic surgeon based in Multan. Practicing at the prestigious Chenab Hospital, he has dedicated his career to helping patients achieve their aesthetic and reconstructive goals with the utmost precision and care.
                </p>
                <p>
                  With extensive training in both surgical and non-surgical procedures, Dr. Waqas believes that true cosmetic enhancement lies in subtlety. The goal is never to look "done," but rather refreshed, confident, and naturally vibrant.
                </p>
                <p>
                  His expertise spans hair transplantation (FUE/FUT), facial rejuvenation, body contouring, reconstructive and burn surgery, and a wide range of non-surgical aesthetic treatments. Each procedure is approached with the precision of a surgeon and the sensitivity of an artist.
                </p>
                <p>
                  Beyond his technical expertise, Dr. Waqas is known for his unwavering commitment to patient privacy. Understanding the deeply personal nature of aesthetic procedures, he and his team ensure that every consultation, treatment, and recovery is handled with absolute discretion and dignity.
                </p>
              </div>
              
              <div className="pt-6 pb-2 border-b border-border/50">
                <h3 className="font-serif font-bold text-primary text-xl mb-4">Qualifications & Affiliations</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start"><Award className="w-5 h-5 text-accent mr-3 shrink-0 mt-0.5" /> Board Certified in Plastic Surgery</li>
                  <li className="flex items-start"><Building2 className="w-5 h-5 text-accent mr-3 shrink-0 mt-0.5" /> Lead Surgeon, Chenab Hospital, Multan</li>
                  <li className="flex items-start"><ShieldCheck className="w-5 h-5 text-accent mr-3 shrink-0 mt-0.5" /> Specialist in Surgical & Non-Surgical Aesthetic Procedures</li>
                </ul>
              </div>

              <div className="pt-6">
                <Link href="/contact">
                  <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-12">
                    Schedule a Private Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">10+</div>
              <div className="text-sm md:text-base font-medium tracking-wide text-white/80">Years of Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">1000+</div>
              <div className="text-sm md:text-base font-medium tracking-wide text-white/80">Procedures Performed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">99%</div>
              <div className="text-sm md:text-base font-medium tracking-wide text-white/80">Patient Satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">100%</div>
              <div className="text-sm md:text-base font-medium tracking-wide text-white/80">Confidential Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Core Values</h2>
            <p className="text-lg text-muted-foreground">The principles that guide every interaction and procedure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 bg-secondary/30 rounded-2xl text-center border border-transparent hover:border-accent/20 transition-colors">
              <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-6" />
              <h3 className="font-serif font-bold text-xl text-primary mb-3">Safety First</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Uncompromising medical standards and state-of-the-art facility environments.</p>
            </div>
            <div className="p-8 bg-secondary/30 rounded-2xl text-center border border-transparent hover:border-accent/20 transition-colors">
              <Star className="w-12 h-12 text-accent mx-auto mb-6" />
              <h3 className="font-serif font-bold text-xl text-primary mb-3">Absolute Privacy</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Your identity and medical details are guarded with the highest level of discretion.</p>
            </div>
            <div className="p-8 bg-secondary/30 rounded-2xl text-center border border-transparent hover:border-accent/20 transition-colors">
              <Sparkles className="w-12 h-12 text-accent mx-auto mb-6" />
              <h3 className="font-serif font-bold text-xl text-primary mb-3">Surgical Excellence</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Meticulous attention to detail to ensure natural, elegant, and lasting results.</p>
            </div>
            <div className="p-8 bg-secondary/30 rounded-2xl text-center border border-transparent hover:border-accent/20 transition-colors">
              <Heart className="w-12 h-12 text-accent mx-auto mb-6" />
              <h3 className="font-serif font-bold text-xl text-primary mb-3">Compassion</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Empathetic care that understands and respects your personal aesthetic journey.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
