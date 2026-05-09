import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050912] pt-20 pb-8 px-6 border-t border-border-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Col 1 */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="Chest Clinic Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <span className="font-display font-bold text-xl tracking-wide">
                Chest Clinic
              </span>
            </Link>
            <p className="text-text-mid italic mb-6">"Every Breath Matters"</p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-text-mid">
              <li><Link href="#about" className="hover:text-primary-light transition-colors">About Us</Link></li>
              <li><Link href="#services" className="hover:text-primary-light transition-colors">Treatments & Services</Link></li>
              <li><Link href="#reviews" className="hover:text-primary-light transition-colors">Patient Reviews</Link></li>
              <li><Link href="#contact" className="hover:text-primary-light transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <address className="not-italic text-text-mid space-y-4">
              <p>
                Srinivasan Complex, 145/74-C, Salai Rd,<br />
                Annamalai Nagar, Tiruchirappalli<br />
                Tamil Nadu 620018
              </p>
              <p>
                <a href="tel:+919487475402" className="hover:text-primary-light transition-colors block">
                  Phone: +91 94874 75402
                </a>
              </p>
            </address>
          </div>
          
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-dim text-center md:text-left">
          <p>© {new Date().getFullYear()} Chest Clinic · Tiruchirappalli · Pulmonology & Respiratory Care</p>
          <p>Designed for better breathing.</p>
        </div>
      </div>
    </footer>
  );
}
