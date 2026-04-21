import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const POSTS = [
  {
    slug: "hair-transplant-multan",
    category: "Hair",
    title: "Hair Transplant in Multan: A Complete Patient Guide (2025)",
    date: "Jan 12, 2025",
    excerpt: "Everything you need to know about FUE and FUT hair restoration, from preparation to recovery and expected results.",
  },
  {
    slug: "prp-treatment-benefits",
    category: "Hair",
    title: "PRP Treatment for Hair Fall: Benefits, Process & Results",
    date: "Jan 05, 2025",
    excerpt: "Discover how your body's own platelets can stimulate hair follicles and reverse thinning naturally without surgery.",
  },
  {
    slug: "acne-scars-microneedling-prp",
    category: "Skin",
    title: "How to Remove Acne Scars: Microneedling with PRP Explained",
    date: "Dec 28, 2024",
    excerpt: "A deep dive into the synergistic effect of collagen induction therapy paired with Platelet-Rich Plasma.",
  },
  {
    slug: "facelift-surgery-expectations",
    category: "Face",
    title: "Facelift Surgery: What to Expect Before, During & After",
    date: "Dec 15, 2024",
    excerpt: "Demystifying the rhytidectomy procedure to help you make an informed decision about facial rejuvenation.",
  },
  {
    slug: "eyelid-surgery-blepharoplasty",
    category: "Face",
    title: "Eyelid Surgery (Blepharoplasty): Is It Right for You?",
    date: "Nov 30, 2024",
    excerpt: "How correcting droopy eyelids can not only restore a youthful look but also improve obstructed vision.",
  },
  {
    slug: "tummy-tuck-recovery-guide",
    category: "Body",
    title: "Tummy Tuck Recovery: Week-by-Week Guide",
    date: "Nov 12, 2024",
    excerpt: "A realistic timeline of the abdominoplasty healing process to help you plan your time off and ensure optimal results.",
  }
];

const CATEGORIES = ["All", "Hair", "Face", "Body", "Skin", "Recovery"];

export default function BlogList() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? POSTS 
    : POSTS.filter(p => p.category === activeCategory || (activeCategory === "Recovery" && p.title.includes("Recovery")));

  return (
    <Layout>
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Plastic Surgery Insights & Guides</h1>
            <p className="text-lg text-muted-foreground">
              Educational resources, procedure breakdowns, and medical advice from Dr. Waqas Javed.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? "bg-primary text-white" 
                    : "bg-secondary text-primary hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <Link key={i} href={`/blog/${post.slug}`}>
                <div className="group cursor-pointer h-full flex flex-col">
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-gradient-to-tr from-accent/20 to-primary/10 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-accent/40 font-medium">Image Area</div>
                    <div className="absolute top-4 left-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-white bg-primary/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1">
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3">
                      {post.date} &middot; Dr. M. Waqas Javed
                    </div>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground mb-6 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="text-primary font-medium text-sm inline-flex items-center group-hover:text-accent transition-colors mt-auto">
                      Read More <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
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
