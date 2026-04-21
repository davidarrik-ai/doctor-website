import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";

const SERVICES_DATA = [
  {
    category: "Hair & Skin",
    id: "hair-skin",
    items: [
      {
        title: "Hair Transplant (FUE/FUT)",
        description: "Advanced surgical hair restoration techniques that provide natural, permanent results. FUE (Follicular Unit Extraction) ensures minimal scarring and faster recovery.",
        benefits: ["Permanent natural results", "Minimal downtime", "No linear scarring (FUE)", "High density coverage"],
      },
      {
        title: "PRP for Hair Fall",
        description: "A non-surgical therapeutic option using your own Platelet-Rich Plasma to stimulate hair follicles, promoting new growth and thickening existing hair.",
        benefits: ["100% natural, uses own blood", "Zero risk of allergic reaction", "Quick 45-minute sessions", "Strengthens thinning hair"],
      },
      {
        title: "Microneedling with PRP for Acne Scars",
        description: "Combining collagen induction therapy with the healing power of PRP to significantly reduce acne scarring, refine skin texture, and promote a radiant glow.",
        benefits: ["Reduces deep acne scars", "Improves skin texture & tone", "Minimizes pore size", "Promotes collagen production"],
      }
    ]
  },
  {
    category: "Face",
    id: "face",
    items: [
      {
        title: "Facelift Surgery (Rhytidectomy)",
        description: "A comprehensive surgical procedure to reduce visible signs of aging in the face and neck, restoring a youthful, rested appearance without looking artificial.",
        benefits: ["Removes excess skin", "Tightens underlying tissues", "Long-lasting results (10+ years)", "Restores youthful contours"],
      },
      {
        title: "Eyelid Lift Surgery (Blepharoplasty)",
        description: "Rejuvenate tired-looking eyes by removing excess skin and fat from the upper and/or lower eyelids, resulting in a more alert and refreshed appearance.",
        benefits: ["Eliminates under-eye bags", "Improves obstructed vision", "Refreshes tired appearance", "Hidden incisions"],
      },
      {
        title: "Botox Injections",
        description: "Quick, relatively painless injections that temporarily relax facial muscles to smooth out crow's feet, frown lines, and forehead wrinkles.",
        benefits: ["Smooths dynamic wrinkles", "Prevents new lines forming", "Quick 'lunchtime' procedure", "Results in 3-7 days"],
      },
      {
        title: "Dermal Fillers",
        description: "Hyaluronic acid treatments to restore lost volume, plump lips, enhance cheekbones, and smooth deep facial creases.",
        benefits: ["Immediate visible results", "Restores youthful volume", "Enhances facial symmetry", "Reversible & temporary"],
      }
    ]
  },
  {
    category: "Body",
    id: "body",
    items: [
      {
        title: "Liposuction",
        description: "Targeted removal of stubborn fat deposits that don't respond to diet and exercise, sculpting a more refined and contoured body shape.",
        benefits: ["Targeted fat reduction", "Improved body contours", "Permanent fat cell removal", "Customizable to multiple areas"],
      },
      {
        title: "Abdominoplasty (Tummy Tuck)",
        description: "Removes excess skin and fat while restoring weakened or separated muscles, creating a smoother, firmer abdominal profile.",
        benefits: ["Flattens abdominal contour", "Removes stretch marks on lower abdomen", "Repairs separated muscles", "Dramatically improves fit of clothing"],
      }
    ]
  },
  {
    category: "Breast",
    id: "breast",
    items: [
      {
        title: "Breast Surgery",
        description: "Comprehensive, discreet surgical options to enhance contour, reduce volume for comfort, or restore youthful positioning.",
        benefits: ["Improved proportions & symmetry", "Relief from physical discomfort (reduction)", "Restored youthful profile (lift)", "Enhanced self-confidence"],
      }
    ]
  },
  {
    category: "Reconstructive & Burn",
    id: "reconstructive",
    items: [
      {
        title: "Burn Surgery & Reconstruction",
        description: "Specialized care to improve function and appearance following burn injuries, utilizing advanced grafting and tissue expansion techniques.",
        benefits: ["Improves range of motion", "Reduces scar contracture", "Restores functional anatomy", "Enhances cosmetic appearance"],
      },
      {
        title: "General Reconstructive Surgery",
        description: "Restoring form and function following trauma, tumor removal, or congenital defects with compassionate, expert surgical care.",
        benefits: ["Functional restoration", "Scar revision", "Defect correction", "Improved quality of life"],
      }
    ]
  },
  {
    category: "Intimate / Private",
    id: "intimate",
    items: [
      {
        title: "Hymenoplasty",
        description: "A delicate, highly confidential surgical procedure performed with absolute discretion and dignity.",
        benefits: ["Complete confidentiality guaranteed", "Performed in a secure setting", "Day-case procedure", "Fast recovery"],
      },
      {
        title: "Vaginoplasty",
        description: "Surgical tightening of the vaginal canal to restore tone and function, often requested post-childbirth.",
        benefits: ["Restores muscular tone", "Enhances intimate comfort", "Highly discreet care", "Improved physical confidence"],
      },
      {
        title: "Other Private Procedures",
        description: "Various personalized, intimate procedures tailored to individual needs, managed with the highest level of medical privacy.",
        benefits: ["Strict privacy protocols", "Non-judgmental environment", "Customized surgical plans", "Compassionate care team"],
      }
    ]
  }
];

export default function Services() {
  return (
    <Layout>
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Our Services</h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive aesthetic and reconstructive procedures delivered with surgical precision, an artist's touch, and absolute confidentiality.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation sticky bar could go here, for now simple layout */}
      <div className="bg-white border-b border-border sticky top-[72px] z-40 hidden md:block">
        <div className="container mx-auto px-6 py-4">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {SERVICES_DATA.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-sm font-medium text-primary/70 hover:text-accent transition-colors">
                  {section.category}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          {SERVICES_DATA.map((section, idx) => (
            <div key={section.id} id={section.id} className={`scroll-mt-32 ${idx !== 0 ? 'mt-24 pt-16 border-t border-border/50' : ''}`}>
              <div className="mb-12 text-center md:text-left">
                <h2 className="text-3xl font-serif font-bold text-primary inline-block relative">
                  {section.category}
                  <div className="absolute -bottom-2 left-0 w-12 h-1 bg-accent rounded-full hidden md:block"></div>
                </h2>
              </div>
              
              <div className="space-y-16">
                {section.items.map((service, sIdx) => (
                  <div key={sIdx} className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start bg-white p-8 rounded-2xl shadow-sm border border-border/30 hover:shadow-md transition-shadow">
                    <div className="w-full lg:w-1/3">
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-tr from-primary/10 to-accent/20 flex items-center justify-center relative">
                         {/* Placeholder for service image */}
                         <span className="text-primary/40 font-medium text-sm absolute">Service Image</span>
                      </div>
                    </div>
                    
                    <div className="w-full lg:w-2/3 space-y-6">
                      <h3 className="text-2xl font-serif font-bold text-primary">{service.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {service.description}
                      </p>
                      
                      <div>
                        <h4 className="font-semibold text-primary mb-4">Key Benefits</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {service.benefits.map((benefit, bIdx) => (
                            <li key={bIdx} className="flex items-start text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-accent mr-2 shrink-0 mt-0.5" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="pt-4">
                        <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                          <Button className="rounded-full bg-primary hover:bg-primary/90 text-white">
                            Book Consultation
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
