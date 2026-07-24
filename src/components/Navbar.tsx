import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { companyData } from "../data/companyData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "HOME", path: "/" },
    { name: "SERVICES", path: "/services" },
    { name: "ABOUT US", path: "/about" },
    { name: "PARTNER", path: "/partner" },
    { name: "CONTACT", path: "/contact" }
  ];

  const getLinkClass = (path: string) => {
    const isActive = location.pathname === path;
    const baseClass = "font-label-md text-label-md tracking-wider transition-colors duration-300 py-1 border-b-2 ";
    if (isActive) {
      return baseClass + "text-secondary border-secondary";
    }
    return baseClass + "text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30";
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? "bg-white/90 backdrop-blur-md shadow-md py-3 border-outline-variant/50" 
          : "bg-white/80 backdrop-blur-sm py-4 border-outline-variant"
      }`}
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center w-full">
        {/* Brand Logo & Name */}
        <Link to="/" className="h-10 md:h-12 flex items-center gap-3 group focus:outline-none">
          <img 
            src={companyData.logoUrl} 
            alt={`${companyData.name} Logo`} 
            className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105" 
          />
          <span className="hidden sm:inline-block text-lg md:text-xl font-headline-md font-bold tracking-tight text-primary uppercase">
            Aurelian Ananta Nexus
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={getLinkClass(link.path)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-[28px]">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-outline-variant shadow-lg overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[260px] opacity-100 py-6" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <nav className="flex flex-col px-margin-mobile gap-4">
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className={`font-label-md text-label-md py-2 border-l-4 pl-4 transition-all ${
                location.pathname === link.path 
                  ? "text-secondary border-secondary bg-surface-container-low" 
                  : "text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
