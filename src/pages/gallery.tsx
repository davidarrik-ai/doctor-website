import { Layout } from "@/components/Layout";
import { ShieldAlert } from "lucide-react";
import imgLipFiller from "@assets/2022-02-10_1776767319524.jpg";
import imgBodyContouring from "@assets/2021-09-18_1776767319527.jpg";
import imgFacelift from "@assets/2025-01-19_1776767319528.jpg";
import imgEyelidRemoval from "@assets/2022-08-17_1776767319528.jpg";
import imgEyelidPtosis from "@assets/2022-04-25_1776767319529.jpg";

const GALLERY_ITEMS = [
  { label: "Facelift Surgery", img: imgFacelift, alt: "Facelift surgery before and after result by Dr. M. Waqas Javed, Multan" },
  { label: "Eyelid Surgery", img: imgEyelidPtosis, alt: "Eyelid surgery (blepharoplasty) before and after result by Dr. M. Waqas Javed" },
  { label: "Eyelid Correction", img: imgEyelidRemoval, alt: "Eyelid correction procedure before and after by Dr. M. Waqas Javed" },
  { label: "Dermal Fillers", img: imgLipFiller, alt: "Lip dermal filler before and after result by Dr. M. Waqas Javed, Multan" },
  { label: "Body Contouring", img: imgBodyContouring, alt: "Body contouring / liposuction before and after result" },
  { label: "Reconstructive Surgery", img: null, alt: "Reconstructive surgery result" },
  { label: "Hair Transplant", img: null, alt: "Hair transplant result" },
  { label: "PRP Therapy", img: null, alt: "PRP hair therapy result" },
  { label: "Tummy Tuck", img: null, alt: "Abdominoplasty result" },
];

export default function Gallery() {
  return (
    <Layout>
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Patient Gallery</h1>
            <p className="text-lg text-muted-foreground">
              A glimpse into the transformative, natural-looking results achieved by Dr. Waqas Javed.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto mb-16 flex items-start gap-4">
            <ShieldAlert className="w-8 h-8 text-accent shrink-0 mt-1" />
            <div>
              <h3 className="font-serif font-bold text-primary text-xl mb-2">A Note on Patient Privacy</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                We adhere to strict ethical guidelines regarding patient confidentiality. While we showcase limited examples online, a comprehensive portfolio of before-and-after photographs for your specific procedure of interest will be shared with you securely during your private consultation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {GALLERY_ITEMS.map((item, i) => (
              <div key={i} className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                {item.img ? (
                  <>
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5">
                      <span className="font-serif text-white text-lg font-semibold block">{item.label}</span>
                      <span className="text-xs uppercase tracking-widest text-white/70">Before & After</span>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent flex flex-col items-center justify-center p-6 text-center text-white">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                    <span className="font-serif text-xl md:text-2xl font-medium mb-2 relative z-10">{item.label}</span>
                    <span className="text-xs uppercase tracking-widest text-white/70 relative z-10">Before & After</span>
                    <span className="text-xs text-white/50 mt-3 relative z-10">Available in clinic</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-20">
            <p className="text-muted-foreground mb-6 font-medium">Complete gallery available upon consultation to respect patient privacy.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
