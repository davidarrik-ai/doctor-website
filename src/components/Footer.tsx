import { Link } from "wouter";
import { Instagram, Linkedin, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-tight text-white mb-6">
              Dr. M. Waqas Javed
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Board-certified plastic and cosmetic surgeon offering premium, confidential care with a patient-first philosophy in Multan, Pakistan.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/drwaqasjaved/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://pk.linkedin.com/in/dr-muhammad-waqas-javed-a3459421b"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.facebook.com/drwaqasjaved/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/80 hover:text-accent transition-colors text-sm">Home</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-accent transition-colors text-sm">About Dr. Waqas</Link></li>
              <li><Link href="/gallery" className="text-white/80 hover:text-accent transition-colors text-sm">Patient Gallery</Link></li>
              <li><Link href="/testimonials" className="text-white/80 hover:text-accent transition-colors text-sm">Testimonials</Link></li>
              <li><Link href="/blog" className="text-white/80 hover:text-accent transition-colors text-sm">Blog & Insights</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services#hair" className="text-white/80 hover:text-accent transition-colors text-sm">Hair Transplant</Link></li>
              <li><Link href="/services#face" className="text-white/80 hover:text-accent transition-colors text-sm">Facelift Surgery</Link></li>
              <li><Link href="/services#body" className="text-white/80 hover:text-accent transition-colors text-sm">Liposuction</Link></li>
              <li><Link href="/services#face" className="text-white/80 hover:text-accent transition-colors text-sm">Botox & Fillers</Link></li>
              <li><Link href="/services#reconstructive" className="text-white/80 hover:text-accent transition-colors text-sm">Reconstructive Surgery</Link></li>
              <li><Link href="/services" className="text-accent hover:text-white transition-colors text-sm font-medium mt-2 inline-block">View All Services &rarr;</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white/80 text-sm">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>Chenab Hospital, Chungi No.1,<br/>Jamilabad Colony, Multan, 60000</span>
              </li>
              <li className="flex items-center space-x-3 text-white/80 text-sm">
                <Phone size={18} className="text-accent shrink-0" />
                <a href="tel:+923312050066" className="hover:text-accent transition-colors">0331 2050066</a>
              </li>
              <li className="flex items-center space-x-3 text-white/80 text-sm">
                <Mail size={18} className="text-accent shrink-0" />
                <Link href="/contact" className="hover:text-accent transition-colors">Book Online</Link>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/contact">
                <button className="w-full bg-accent hover:bg-accent/90 text-white rounded-full py-3 text-sm font-medium transition-colors">
                  Schedule Consultation
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-white/60 text-xs">
          <p>&copy; {new Date().getFullYear()} Dr. M. Waqas Javed. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
