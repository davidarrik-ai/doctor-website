import { Layout } from "@/components/Layout";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Calendar, User, ArrowRight } from "lucide-react";

export default function BlogDetail() {
  const { slug } = useParams();
  
  // Hardcoded for the required sample article
  const isTargetArticle = slug === "hair-transplant-multan";

  return (
    <Layout>
      <article className="pt-32 pb-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-primary truncate">
              {isTargetArticle ? "Hair Transplant Guide" : "Article"}
            </span>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-6 leading-[1.15]">
              {isTargetArticle 
                ? "Hair Transplant in Multan: A Complete Patient Guide (2025)" 
                : "Blog Post Title"}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 md:gap-8 text-sm text-muted-foreground py-4 border-y border-border">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2 text-accent" />
                <span className="font-medium text-primary">Dr. M. Waqas Javed</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-accent" />
                <span>Jan 12, 2025</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-accent" />
                <span>5 min read</span>
              </div>
              <div className="ml-auto">
                <span className="px-3 py-1 bg-secondary text-primary rounded-full text-xs font-bold uppercase tracking-wider">
                  Hair
                </span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[21/9] w-full rounded-2xl bg-gradient-to-tr from-primary to-accent mb-12 flex items-center justify-center shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
            <span className="text-white/60 font-serif text-xl z-10">Featured Image Placeholder</span>
          </div>

          {/* Content */}
          <div className="prose prose-lg md:prose-xl max-w-none prose-headings:font-serif prose-headings:text-primary prose-p:text-muted-foreground prose-a:text-accent prose-li:text-muted-foreground">
            {isTargetArticle ? (
              <>
                <p className="lead text-xl md:text-2xl text-primary/80 font-serif italic mb-8">
                  Hair loss can profoundly impact self-confidence. Fortunately, modern hair restoration techniques available right here in Multan offer permanent, natural-looking results that can truly change lives.
                </p>

                <h2>Understanding Hair Transplants: FUE vs. FUT</h2>
                <p>
                  A hair transplant involves moving hair follicles from a dense area of the scalp (usually the back) to a thinning or bald area. There are two primary techniques used globally, both offered with expert precision at our clinic.
                </p>
                <h3>FUE (Follicular Unit Extraction)</h3>
                <p>
                  This is the most advanced and highly requested technique. Individual follicles are extracted one by one using micro-punches. It leaves no linear scar, healing is fast, and the results are incredibly natural. It's ideal for patients who like to wear their hair short.
                </p>
                <h3>FUT (Follicular Unit Transplantation)</h3>
                <p>
                  Often referred to as the "strip method," FUT involves removing a thin strip of scalp from the back of the head. The follicles are then microscopically dissected and implanted. It allows for a high volume of grafts in a single session, making it suitable for extensive hair loss.
                </p>

                <h2>The Procedure: What to Expect</h2>
                <p>
                  At Chenab Hospital, patient comfort and privacy are our top priorities. Here is what your procedure day looks like:
                </p>
                <ul>
                  <li><strong>Preparation:</strong> The donor and recipient areas are mapped and marked. Local anesthesia is administered to ensure a painless experience.</li>
                  <li><strong>Extraction:</strong> Follicles are carefully harvested preserving their structural integrity.</li>
                  <li><strong>Implantation:</strong> Dr. Waqas meticulously implants the follicles, paying close attention to the angle, direction, and density to mimic natural hair growth.</li>
                </ul>

                <h2>Recovery Timeline</h2>
                <p>Recovery is generally swift, but it requires patience to see the final results.</p>
                <ul>
                  <li><strong>Days 1-3:</strong> Mild swelling and redness. You will need to sleep with your head elevated.</li>
                  <li><strong>Days 4-10:</strong> Small scabs form and eventually fall off. You can usually return to work.</li>
                  <li><strong>Weeks 2-4:</strong> The transplanted hairs will fall out. Do not panic—this is a normal phase called "shock loss." The follicles remain healthy underneath.</li>
                  <li><strong>Months 3-4:</strong> New, fine hair begins to grow.</li>
                  <li><strong>Months 9-12:</strong> Final, dense results are visible. Your hair can be cut, styled, and treated normally.</li>
                </ul>

                <h2>Cost and Consultation in Multan</h2>
                <p>
                  The cost of a hair transplant varies based on the number of grafts required. We do not believe in a one-size-fits-all approach. During your private consultation, Dr. Waqas will assess your scalp, discuss your goals, and provide a transparent, personalized treatment plan.
                </p>
              </>
            ) : (
              <p>Content for {slug} will be loaded here.</p>
            )}
          </div>

          {/* Author Box */}
          <div className="mt-16 pt-12 border-t border-border">
            <div className="bg-secondary/30 p-8 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent shrink-0 flex items-center justify-center text-white/50 text-xs text-center p-2 shadow-sm">
                Portrait
              </div>
              <div className="text-center sm:text-left">
                <h4 className="font-serif text-xl font-bold text-primary mb-1">Dr. M. Waqas Javed</h4>
                <div className="text-accent text-sm font-medium uppercase tracking-wider mb-3">Board-Certified Plastic Surgeon</div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Dedicated to providing premium, confidential aesthetic and reconstructive care in Multan. Dr. Waqas combines surgical excellence with an artistic eye to deliver natural, life-enhancing results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* CTA Strip */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6">Discuss Your Hair Restoration Goals</h2>
          <p className="text-white/80 mb-8">Schedule a private consultation to receive a personalized assessment and treatment plan.</p>
          <Link href="/contact">
            <Button className="rounded-full bg-accent hover:bg-accent/90 text-white px-8 h-12">
              Book a Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center md:text-left">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "PRP Treatment for Hair Fall: Process & Results", cat: "Hair", slug: "prp-treatment-benefits" },
              { title: "Botox vs Fillers: Key Differences Explained", cat: "Face", slug: "botox-vs-fillers" },
              { title: "Tummy Tuck Recovery: Week-by-Week Guide", cat: "Body", slug: "tummy-tuck-recovery-guide" }
            ].map((post, i) => (
              <Link key={i} href={`/blog/${post.slug}`}>
                <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group cursor-pointer border border-border/50 h-full flex flex-col">
                  <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">{post.cat}</div>
                  <h4 className="font-serif font-bold text-primary mb-4 group-hover:text-accent transition-colors text-lg leading-snug">{post.title}</h4>
                  <div className="mt-auto text-sm font-medium text-primary flex items-center">
                    Read Post <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
