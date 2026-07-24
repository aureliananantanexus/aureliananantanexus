import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { companyData } from "../data/companyData";

export default function Contact() {
  const verticals = [
    { name: "HEMM", icon: "agriculture", path: "/services/hemm" },
    { name: "PARTS", icon: "settings", path: "/services/spare-parts" },
    { name: "MANPOWER", icon: "groups", path: "/services/manpower" },
    { name: "TRADING", icon: "handshake", path: "/services/trading" },
    { name: "CIVIL", icon: "architecture", path: "/services/civil-construction" },
    { name: "RENEWABLE", icon: "recycling", path: "/services/renewable-energy" },
    { name: "SOLAR EPC", icon: "solar_power", path: "/services/solar-epc" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Decorative Hero Header */}
      <section className="relative h-72 md:h-96 bg-primary-container overflow-hidden pt-20 flex flex-col justify-center">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-margin-mobile">
          <motion.h1 
            className="text-white font-headline-lg text-3xl md:text-5xl mb-4 font-bold"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Contact Our Experts
          </motion.h1>
          <div className="w-16 h-1 bg-secondary mb-6"></div>
          <p className="text-accent font-label-md text-xs md:text-sm tracking-[0.4em] uppercase font-semibold">
            {companyData.tagline}
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-24 relative z-20 mb-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter items-stretch">
          
          {/* Left Column: Premium Direct Inquiries Card */}
          <motion.div 
            className="lg:col-span-7 bg-white p-8 md:p-16 shadow-2xl border-t-8 border-primary text-left flex flex-col justify-between animate-fade-in"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="font-headline-md text-3xl text-primary mb-4 font-bold">
                Connect Directly
              </h2>
              <p className="text-on-surface-variant mb-8 text-body-lg">
                To maintain maximum operational efficiency, all incoming proposals and requests are routed directly to our respective Division Leads. Reach out via email or phone to initiate a project consultation.
              </p>

              <div className="space-y-8 my-10">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-2xl mt-1">schedule</span>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Corporate Hours</h4>
                    <p className="text-on-surface-variant text-sm">Monday – Saturday: 9:00 AM – 6:00 PM (IST)</p>
                    <p className="text-on-surface-variant/80 text-xs mt-1">Closed on Sundays and National Holidays</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-2xl mt-1">quickreply</span>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Response Commitment</h4>
                    <p className="text-on-surface-variant text-sm">We review all incoming inquiries and get back to you within 24 business hours with initial analysis or calendar availability.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-2xl mt-1">gavel</span>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Operational Compliance</h4>
                    <p className="text-on-surface-variant text-sm">All contract negotiations and service quotes are governed strictly under our standard ISO regulatory safety and compliance guidelines.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-surface-container-high">
              <a 
                href={`mailto:${companyData.email}`}
                className="flex-1"
              >
                <button className="w-full bg-primary text-on-primary hover:bg-primary/95 px-6 py-4 font-label-md text-xs uppercase tracking-widest hover:translate-y-[-2px] transition-all duration-300 font-extrabold cursor-pointer text-center flex items-center justify-center gap-2 rounded-lg shadow-md shadow-primary/10">
                  <span className="material-symbols-outlined text-sm">mail</span> Send Direct Email
                </button>
              </a>
              <a 
                href={`tel:${companyData.phone.replace(/\s+/g, "")}`}
                className="flex-1"
              >
                <button className="w-full border-2 border-primary text-primary hover:bg-primary/5 px-6 py-4 font-label-md text-xs uppercase tracking-widest hover:translate-y-[-2px] transition-all duration-300 font-extrabold cursor-pointer text-center flex items-center justify-center gap-2 rounded-lg">
                  <span className="material-symbols-outlined text-sm">call</span> Call Office Line
                </button>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Info & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8 items-stretch justify-between">
            {/* Info Card */}
            <motion.div 
              className="bg-white border border-outline-variant p-8 md:p-12 shadow-sm text-left flex flex-col justify-between h-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <div className="mb-10">
                <h3 className="font-headline-sm text-xl text-primary mb-8 border-l-4 border-secondary pl-6 font-bold">
                  Corporate Identity
                </h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-surface-container rounded-sm text-primary">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider mb-1 font-semibold">
                        Phone
                      </p>
                      <p className="text-body-lg text-primary font-semibold">
                        <a href={`tel:${companyData.phone.replace(/\s+/g, "")}`} className="hover:underline">
                          {companyData.phone}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-surface-container rounded-sm text-primary">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider mb-1 font-semibold">
                        Email
                      </p>
                      <p className="text-body-lg text-primary font-semibold break-all">
                        <a href={`mailto:${companyData.email}`} className="hover:underline">
                          {companyData.email}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-surface-container rounded-sm text-primary">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider mb-1 font-semibold">
                        Head Office
                      </p>
                      <p className="text-body-md text-on-surface leading-relaxed break-words">
                        {companyData.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="pt-6 border-t border-surface-container-high flex gap-4">
                <a 
                  href={`mailto:${companyData.email}`} 
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </a>
                <a 
                  href={`tel:${companyData.phone.replace(/\s+/g, "")}`}
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-[20px]">call</span>
                </a>
              </div>
            </motion.div>

            {/* Map Preview */}
            <motion.div 
              className="h-64 md:h-72 w-full relative group overflow-hidden border border-outline-variant shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <img 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                src={companyData.mapPreviewImage} 
                alt="A stylized aerial architectural map rendering of Mumbai's Palava Downtown area" 
              />
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500"></div>
              
              <a 
                href="https://maps.google.com/?q=Palava+Downtown+Dombivli+Mumbai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-6 left-6 bg-white border border-outline-variant px-5 py-3 flex items-center gap-3 shadow-md hover:bg-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined text-primary">map</span>
                <span className="text-primary text-label-md font-label-md uppercase tracking-wider font-semibold">
                  Open Google Maps
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Verticals Bento Badges */}
      <section className="py-20 bg-white border-t border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-12">
            <p className="text-secondary font-label-md text-label-md tracking-[0.2em] mb-2 font-bold uppercase">
              OPERATIONAL EXCELLENCE
            </p>
            <h2 className="font-headline-md text-2xl md:text-3xl text-primary font-bold">
              Our Global Service Verticals
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {verticals.map((vert, vertIdx) => (
              <Link 
                key={vertIdx}
                to={vert.path}
                className="flex flex-col items-center p-6 bg-surface-container-low border border-outline-variant/60 hover:border-primary hover:shadow-md transition-all duration-300 group cursor-pointer text-center rounded-xl"
              >
                <span className="material-symbols-outlined text-primary text-4xl mb-3 transition-transform duration-300 group-hover:scale-110">
                  {vert.icon}
                </span>
                <span className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-tighter font-semibold">
                  {vert.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
