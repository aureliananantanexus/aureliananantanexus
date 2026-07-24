import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { servicesData, techSpecsData } from "../data/servicesData";

const serviceThemes: Record<string, {
  bg: string;
  border: string;
  iconBg: string;
  iconColor: string;
  titleColor: string;
  textColor: string;
  linkColor: string;
  hoverGlow: string;
  accentBar: string;
  badge: string;
}> = {
  "hemm": {
    bg: "bg-gradient-to-br from-amber-50/90 to-orange-50/95 hover:from-amber-500 hover:to-orange-600",
    border: "border-amber-200/60 hover:border-transparent",
    iconBg: "bg-amber-100 group-hover:bg-white/20",
    iconColor: "text-amber-700 group-hover:text-white",
    titleColor: "text-amber-950 group-hover:text-white",
    textColor: "text-amber-900/80 group-hover:text-amber-50",
    linkColor: "text-amber-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(245,158,11,0.35)]",
    accentBar: "bg-gradient-to-r from-amber-500 to-orange-500",
    badge: "HEMM Operations"
  },
  "spare-parts": {
    bg: "bg-gradient-to-br from-cyan-50/90 to-blue-50/95 hover:from-cyan-500 hover:to-blue-600",
    border: "border-cyan-200/60 hover:border-transparent",
    iconBg: "bg-cyan-100 group-hover:bg-white/20",
    iconColor: "text-cyan-700 group-hover:text-white",
    titleColor: "text-cyan-950 group-hover:text-white",
    textColor: "text-cyan-900/80 group-hover:text-cyan-50",
    linkColor: "text-cyan-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(6,182,212,0.35)]",
    accentBar: "bg-gradient-to-r from-cyan-500 to-blue-500",
    badge: "Logistics & Supply"
  },
  "manpower": {
    bg: "bg-gradient-to-br from-emerald-50/90 to-teal-50/95 hover:from-emerald-500 hover:to-teal-600",
    border: "border-emerald-200/60 hover:border-transparent",
    iconBg: "bg-emerald-100 group-hover:bg-white/20",
    iconColor: "text-emerald-700 group-hover:text-white",
    titleColor: "text-emerald-950 group-hover:text-white",
    textColor: "text-emerald-900/80 group-hover:text-emerald-50",
    linkColor: "text-emerald-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(16,185,129,0.35)]",
    accentBar: "bg-gradient-to-r from-emerald-500 to-teal-500",
    badge: "Workforce Deploy"
  },
  "trading": {
    bg: "bg-gradient-to-br from-indigo-50/90 to-purple-50/95 hover:from-indigo-500 hover:to-purple-600",
    border: "border-indigo-200/60 hover:border-transparent",
    iconBg: "bg-indigo-100 group-hover:bg-white/20",
    iconColor: "text-indigo-700 group-hover:text-white",
    titleColor: "text-indigo-950 group-hover:text-white",
    textColor: "text-indigo-900/80 group-hover:text-indigo-50",
    linkColor: "text-indigo-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(99,102,241,0.35)]",
    accentBar: "bg-gradient-to-r from-indigo-500 to-purple-500",
    badge: "Global Commerce"
  },
  "civil-construction": {
    bg: "bg-gradient-to-br from-rose-50/90 to-red-50/95 hover:from-rose-500 hover:to-red-600",
    border: "border-rose-200/60 hover:border-transparent",
    iconBg: "bg-rose-100 group-hover:bg-white/20",
    iconColor: "text-rose-700 group-hover:text-white",
    titleColor: "text-rose-950 group-hover:text-white",
    textColor: "text-rose-900/80 group-hover:text-rose-50",
    linkColor: "text-rose-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(244,63,94,0.35)]",
    accentBar: "bg-gradient-to-r from-rose-500 to-red-500",
    badge: "Infrastructure"
  },
  "renewable-energy": {
    bg: "bg-gradient-to-br from-green-50/90 to-emerald-50/95 hover:from-green-500 hover:to-emerald-600",
    border: "border-green-200/60 hover:border-transparent",
    iconBg: "bg-green-100 group-hover:bg-white/20",
    iconColor: "text-green-700 group-hover:text-white",
    titleColor: "text-green-950 group-hover:text-white",
    textColor: "text-green-900/80 group-hover:text-green-50",
    linkColor: "text-green-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(34,197,94,0.35)]",
    accentBar: "bg-gradient-to-r from-green-500 to-emerald-500",
    badge: "Clean Transitions"
  },
  "solar-epc": {
    bg: "bg-gradient-to-br from-orange-50/90 to-amber-50/95 hover:from-orange-500 hover:to-amber-600",
    border: "border-orange-200/60 hover:border-transparent",
    iconBg: "bg-orange-100 group-hover:bg-white/20",
    iconColor: "text-orange-700 group-hover:text-white",
    titleColor: "text-orange-950 group-hover:text-white",
    textColor: "text-orange-900/80 group-hover:text-orange-50",
    linkColor: "text-orange-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(249,115,22,0.35)]",
    accentBar: "bg-gradient-to-r from-orange-500 to-amber-500",
    badge: "Utility Solar"
  }
};

const defaultTheme = {
  bg: "bg-gradient-to-br from-slate-50/90 to-slate-100/95 hover:from-slate-500 hover:to-slate-600",
  border: "border-slate-200/60 hover:border-transparent",
  iconBg: "bg-slate-100 group-hover:bg-white/20",
  iconColor: "text-slate-700 group-hover:text-white",
  titleColor: "text-slate-950 group-hover:text-white",
  textColor: "text-slate-900/80 group-hover:text-slate-50",
  linkColor: "text-slate-800 group-hover:text-white",
  hoverGlow: "hover:shadow-[0_15px_30px_rgba(100,116,139,0.35)]",
  accentBar: "bg-slate-500",
  badge: "PILLAR EX"
};

export default function Services() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-margin-desktop py-16 text-center">
        <div className="flex flex-col items-center max-w-4xl mx-auto">
          <div className="dot-accent mb-6"></div>
          <motion.h1 
            className="text-4xl md:text-5xl font-headline-lg text-primary mb-6 leading-tight font-bold"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Engineering Tomorrow, Powering Possibilities
          </motion.h1>
          <motion.p 
            className="text-body-lg text-on-surface-variant mb-10 max-w-2xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Aurelian Ananta Nexus delivers precision-engineered solutions across heavy machinery, energy, and infrastructure. Our seven pillars of excellence represent the pinnacle of industrial integrity and global scale.
          </motion.p>
          <div className="hairline-divider w-full max-w-md"></div>
        </div>
      </section>

      {/* Services Pillars Grid */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {servicesData.map((service) => {
            if (service.isPremium) return null; // Render the premium full-width card separately below
            const theme = serviceThemes[service.id] || defaultTheme;
            return (
              <motion.div 
                key={service.id}
                variants={cardVariants}
                className={`group relative overflow-hidden border ${theme.border} ${theme.bg} ${theme.hoverGlow} p-8 md:p-10 rounded-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between`}
              >
                {/* Colorful Top Accent Line */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />

                <div className="relative z-10">
                  <div className="mb-6 flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${theme.iconBg}`}>
                      <span className={`material-symbols-outlined text-3xl transition-transform duration-500 ${theme.iconColor}`}>
                        {service.iconName}
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 text-[10px] uppercase font-extrabold tracking-wider rounded-full border border-current ${theme.iconColor} ${theme.iconBg}`}>
                      {theme.badge}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-headline-md mb-4 font-bold transition-colors duration-500 ${theme.titleColor}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-8 transition-colors duration-500 ${theme.textColor}`}>
                    {service.description}
                  </p>
                  
                  {/* Aspect Ratio 16:9 for images */}
                  <div className="aspect-video w-full overflow-hidden mb-8 rounded-xl bg-surface-container border border-outline-variant/30 group-hover:border-white/20 transition-colors duration-500">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      src={service.imageUrl} 
                      alt={service.imageAlt} 
                      loading="lazy"
                    />
                  </div>
                </div>

                <Link 
                  to={`/services/${service.id}`} 
                  className={`font-label-md text-xs inline-flex items-center gap-2 group-hover:gap-4 transition-all duration-300 font-bold uppercase tracking-wider ${theme.linkColor}`}
                >
                  {service.linkText} <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                </Link>
              </motion.div>
            );
          })}

          {/* Premium Solar EPC Card (Takes full column-span) */}
          {servicesData.filter(s => s.isPremium).map((service) => (
            <motion.div 
              key={service.id}
              variants={cardVariants}
              className="group lg:col-span-3 bg-gradient-to-br from-[#091426] via-[#15253e] to-[#251f12] border border-[#c5a059]/40 p-8 md:p-16 transition-all duration-500 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center text-white rounded-3xl shadow-[0_20px_40px_rgba(197,160,89,0.15)] hover:shadow-[0_25px_50px_rgba(197,160,89,0.25)] relative overflow-hidden"
            >
              {/* Decorative Background Lighting Effect */}
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-[#c5a059]/10 to-transparent pointer-events-none rounded-full blur-3xl z-0" />
              
              <div className="flex-1 order-2 lg:order-1 text-left relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#c5a059]/20 to-[#c5a059]/5 flex items-center justify-center border border-[#c5a059]/30">
                    <span className="material-symbols-outlined text-accent text-4xl">
                      {service.iconName}
                    </span>
                  </div>
                  <span className="text-accent font-label-md tracking-[0.2em] font-extrabold text-sm uppercase">
                    {service.pillar}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-headline-lg text-white mb-6 font-bold leading-tight">
                  {service.title}
                </h3>
                <p className="text-white/80 mb-8 text-body-lg leading-relaxed">
                  {service.description}
                </p>
                
                {service.specs && (
                  <div className="grid grid-cols-2 gap-8 mb-8 border-l-2 border-accent pl-8">
                    {service.specs.map((spec, index) => (
                      <div key={index}>
                        <p className="text-white/50 font-label-sm text-xs mb-1 uppercase tracking-widest font-bold">
                          {spec.label}
                        </p>
                        <p className="text-accent text-2xl font-headline-sm font-bold">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-4 relative z-20">
                  <Link to="/contact">
                    <button className="bg-accent text-primary px-8 py-4 font-label-md text-xs uppercase tracking-widest hover:bg-accent/90 active:scale-95 transition-all font-extrabold cursor-pointer rounded-lg shadow-lg shadow-accent/20">
                      Contact Solar Division
                    </button>
                  </Link>
                  <Link to={`/services/${service.id}`}>
                    <button className="border-2 border-white/20 hover:border-accent text-white hover:text-accent px-8 py-4 font-label-md text-xs uppercase tracking-widest hover:bg-white/5 active:scale-95 transition-all font-extrabold cursor-pointer rounded-lg">
                      View Specifications
                    </button>
                  </Link>
                </div>
              </div>

              <div className="flex-1 w-full order-1 lg:order-2 aspect-video lg:h-[400px] overflow-hidden bg-primary/20 rounded-2xl border border-white/10 relative z-10 shadow-2xl">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" 
                  src={service.imageUrl} 
                  alt={service.imageAlt} 
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Technical Specifications Catalog */}
      <section className="bg-surface-container py-24 border-t border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="text-left">
              <h2 className="text-3xl font-headline-lg text-primary mb-4 font-bold">Technical Specifications</h2>
              <p className="text-on-surface-variant max-w-2xl text-body-lg">
                Our service delivery follows strict ISO-certified engineering protocols. Explore the depth of our technical capabilities below.
              </p>
            </div>
            
            <a 
              href="#/contact" 
              className="bg-primary text-on-primary px-8 py-4 font-label-md text-label-md flex items-center gap-3 hover:bg-primary/95 transition-all rounded-DEFAULT cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined">download</span> REQUEST SPEC SHEET
            </a>
          </div>

          <div className="bg-white border border-outline-variant shadow-md overflow-x-auto rounded-sm custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant">
                  <th className="p-6 font-label-md text-label-md text-primary uppercase tracking-wider font-bold">SERVICE CATEGORY</th>
                  <th className="p-6 font-label-md text-label-md text-primary uppercase tracking-wider font-bold">PRIMARY DOMAIN</th>
                  <th className="p-6 font-label-md text-label-md text-primary uppercase tracking-wider font-bold">ENGINEERING STANDARD</th>
                  <th className="p-6 font-label-md text-label-md text-primary uppercase tracking-wider font-bold">REGION</th>
                </tr>
              </thead>
              <tbody className="text-on-surface-variant divide-y divide-outline-variant/60">
                {techSpecsData.map((techSpec, index) => (
                  <tr key={index} className="hover:bg-surface-container-low transition-colors cursor-pointer group">
                    <td className="p-6 font-semibold text-primary">{techSpec.category}</td>
                    <td className="p-6">{techSpec.domain}</td>
                    <td className="p-6 font-mono text-sm">{techSpec.standard}</td>
                    <td className="p-6 flex items-center justify-between gap-3">
                      <span>{techSpec.region}</span> 
                      <span className="dot-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
