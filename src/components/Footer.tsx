import { Link } from "react-router-dom";
import { companyData } from "../data/companyData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050b14] text-white border-t border-white/10 mt-auto">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-gutter">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="h-12 flex items-center gap-3">
            <div className="bg-white p-1.5 rounded-lg flex items-center justify-center shadow-md h-full aspect-square">
              <img 
                src={companyData.logoUrl} 
                alt={`${companyData.name} Logo`} 
                className="h-full w-auto object-contain" 
              />
            </div>
            <span className="text-lg font-headline-md font-bold tracking-tight uppercase text-accent">
              {companyData.name}
            </span>
          </div>
          <p className="text-body-md text-white/65 leading-relaxed max-w-sm text-left">
            Corporate Excellence through Technical Mastery. Leading the way in heavy industry and renewable energy sectors with precision and integrity.
          </p>
          <div className="flex gap-4 justify-start">
            <a 
              href={`mailto:${companyData.email}`}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent hover:bg-white/5 transition-all duration-300"
              aria-label="Send email"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </a>
            <a 
              href={`tel:${companyData.phone.replace(/\s+/g, "")}`}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent hover:bg-white/5 transition-all duration-300"
              aria-label="Call headquarters"
            >
              <span className="material-symbols-outlined text-[20px]">call</span>
            </a>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.origin + window.location.pathname);
                alert("Site link copied to clipboard!");
              }}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent hover:bg-white/5 transition-all duration-300 cursor-pointer"
              aria-label="Copy website link"
            >
              <span className="material-symbols-outlined text-[20px]">share</span>
            </button>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="md:col-span-3 space-y-6 text-left">
          <h4 className="text-label-md font-label-md text-accent uppercase tracking-widest border-b border-white/10 pb-3 mb-2 font-bold">
            QUICK LINKS
          </h4>
          <nav className="flex flex-col gap-3">
            <Link to="/" className="text-body-md text-white/60 hover:text-accent hover:translate-x-1 transition-all duration-300">
              Home Page
            </Link>
            <Link to="/services" className="text-body-md text-white/60 hover:text-accent hover:translate-x-1 transition-all duration-300">
              Services & Pillars
            </Link>
            <Link to="/about" className="text-body-md text-white/60 hover:text-accent hover:translate-x-1 transition-all duration-300">
              Leadership & Creed
            </Link>
            <Link to="/partner" className="text-body-md text-white/60 hover:text-accent hover:translate-x-1 transition-all duration-300">
              Partner With Us
            </Link>
            <Link to="/contact" className="text-body-md text-white/60 hover:text-accent hover:translate-x-1 transition-all duration-300">
              Contact & Support
            </Link>
          </nav>
        </div>

        {/* Headquarters & Contact Info */}
        <div className="md:col-span-4 space-y-6 text-left">
          <h4 className="text-label-md font-label-md text-accent uppercase tracking-widest border-b border-white/10 pb-3 mb-2 font-bold">
            HEAD OFFICE
          </h4>
          <p className="text-body-md text-white/60 leading-relaxed font-body-md">
            {companyData.address}
          </p>
          <div className="pt-2">
            <p className="text-accent font-bold text-lg font-body-lg">
              <a href={`tel:${companyData.phone.replace(/\s+/g, "")}`} className="hover:underline">
                {companyData.phone}
              </a>
            </p>
            <p className="text-white/60 font-body-md break-all">
              <a href={`mailto:${companyData.email}`} className="hover:underline">
                {companyData.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-white/5 text-center">
        <p className="font-label-sm text-xs text-white/35 tracking-widest uppercase font-semibold">
          © {currentYear} {companyData.legalName} • All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
