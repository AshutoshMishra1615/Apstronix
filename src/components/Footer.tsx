import React from "react";
import { Youtube, Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background text-surface-300 border-t border-surface-700 relative">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Contact Section - Spans 5 columns */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-xl font-bold text-surface-50 tracking-tight flex items-center gap-3">
              Get in Touch
            </h3>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-surface-900 p-2 rounded-md border border-surface-800 text-surface-400">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs font-medium text-surface-500 mb-1 uppercase tracking-wide">
                    Sales & Queries
                  </p>
                  <a
                    href="tel:+917008717365"
                    className="block text-base text-surface-200 hover:text-surface-50 transition font-medium"
                  >
                    +91 70087 17365
                  </a>
                  <a
                    href="tel:+918847834048"
                    className="block text-base text-surface-200 hover:text-surface-50 transition font-medium"
                  >
                    +91 88478 34048
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-surface-900 p-2 rounded-md border border-surface-800 text-surface-400">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-medium text-surface-500 mb-1 uppercase tracking-wide">
                    Email Us
                  </p>
                  <a
                    href="mailto:info@apstronix.com"
                    className="text-base text-surface-200 hover:text-surface-50 transition font-medium"
                  >
                    info@apstronix.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="bg-surface-900 p-2 rounded-md border border-surface-800 text-surface-400">
                  <MapPin size={18} />
                </div>
                <div className="text-surface-300 text-sm leading-relaxed">
                  <p className="font-semibold text-surface-50 mb-1">
                    Apstronics Technologies Private Limited
                  </p>
                  <p>TI-103/B, TIIR Building, NIT Rourkela</p>
                  <p>Odisha - 769008, India</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="pt-4 flex gap-4">
              <a
                href="https://www.youtube.com/@apstronix"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface-900 hover:bg-surface-800 border border-surface-800 p-3 rounded-lg transition-all text-surface-400 hover:text-surface-50"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Logo Grid - Spans 7 columns */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-surface-50 tracking-tight mb-8">
              Incubated & Supported By
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { file: "NITR.png", alt: "NIT Rourkela" },
                { file: "FTBI.png", alt: "FTBI" },
                { file: "STARTUP INDIA.png", alt: "Startup India" },
                { file: "DST NIDHI.png", alt: "DST NIDHI" },
                { file: "MEITY.png", alt: "MeitY" },
                { file: "ISM.png", alt: "ISM" },
              ].map((logo, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors h-24"
                >
                  <img
                    src={`/logos/${logo.file}`}
                    alt={logo.alt}
                    className="max-h-full max-w-full object-contain filter  transition-all duration-300 opacity-80 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="border-t border-surface-800 pt-8 mt-12 mb-8">
          <p className="text-center text-surface-300 text-lg">
            <span className="text-surface-50 font-semibold">
              Monday – Friday
            </span>
            <span className="mx-3 text-surface-500">•</span>
            <span className="text-surface-50 font-semibold">
              10:00 AM – 6:00 PM IST
            </span>
          </p>
        </div>

        <div className="border-t border-surface-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-surface-500">
            © {currentYear} Apstronics Technologies Pvt. Ltd. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-surface-500">
            <a href="#" className="hover:text-surface-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-surface-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
