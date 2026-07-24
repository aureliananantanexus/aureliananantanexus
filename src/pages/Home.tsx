import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { companyData } from "../data/companyData";
import { servicesData } from "../data/servicesData";

const heroImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDR22BJw-C8ONqD9UyTp7YUlw3fxd-aJesxx00A1fhth0hOftXOPNcIWAB0_IYRsZ-FvzratYOdpW6ux3ikiQTnvhdFjZ3oF0kdN8lCm_kVPfUFaV3jKfGMUH7gxJDGAWxOhJPKkJn5DaGYSlwowC0wNnKMEZxUDc_nCH2WE92Ii5MBM7Pr7WIbGdZiISsNuvvnrkKeY9T_KPSwaHr1otDenW-yXplT9msYPx7c1WuuPt72ysqDPQIWsqP3W9UY0_TAOsVJ3064DGVg", // Solar & Wind landscape
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBB7G-4-geb7WeyBaGcfMAUoFmj0IADD9gfv3ZD9fUOo4CZMn2D8Sgsxdd3LVnEMhhD_UT-1MKGhIjgaUYFZxRVG1BX1mrRDWDcHzbAwz8ciin1LmnQV-1lzT_HCqWHJIO2bW0Wf5XOb_W4S20LbeI9QqpYgk0uPAS8b2rl777ysEYqkMyvvdo5fH9CPKxv7K-n71gfP5-Be5z8vDlti7PMH42sL8aOo5FQHT8Hf2P5Fa1xeZzCsnd6LnewzX-FIGKI-GIAp1MeQuFT", // HEMM Excavation
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAOYX11Tu0bYqOH5_TqPNcZ6sGkUA-IAofJ4ccK2u6fcQStV9_2OoXJ7Ri2HdZ8Xpop0UO_EoWCG8sV2Dv0WwLaVk0oIA1TfLkdj8Qo-Cxwng4DIsjQR_smRxSt00YEpMewa7uCdvr_uruxoPHeAZkgIGyFBYGvcqvYQVDqi99eDVgMuVAPRmbrFyfMPyAwVicaoOg7hteoqdrMp91afmEWIwIdiO5jjasf0uXmXGELIlmuCgJlmdyyu7db26KzXHTEx7DTdQ5r4Byo", // Solar Array landscape
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBSvNRxeIVmbA6hdqTa2jjMt6pps4DgBNoJT6yR_RqPOU8lxrrnXadjei8gYs-6jzEwzk6yIyz5gwPZsTycS3GrBclasHbDm67TE4CowiGe0JBJVj_mHEw-1mJX0y1k5fnXseDGexsm7kmllRoHoZUq3_6EQCsxoeTcQI3VIgCuolpKlYCxrdk1yfYiMNVqs2Wxt9vGt2tFC1jb7sOmcT2rd8mKuI5NfysfQEZk9q7KXEZCG31wtCKYpbtLA8pKfg-SZ6uxZHDwgZWc", // Civil construction
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCLoybz67A_CxZaFXLTCicLJsWhoMw1PbxEx2m1s2bhksAvBKEdSN1MCHtxvXVqbUf51COd4No9qbCDZhyFJj2NTfkdj89zVFhIPZUQZ8JNifrIiMWKDk-Oh4RoFku3Aypg4tXCFjTKKJOU1WGEZUXrNd6qibKDPrL85aWXxPKzR2bARLGVj_UBGxh1YXD5hOUsE7wjxE0ivtwxyf-S5Ped4MlyxbER3TuypWgqC2O3l1E6dVOLJG8XqMICTsNC1jS-dfMUn9jsB9Wy"  // Shipping port
];

const heroVideos = [
  "https://cdn.coverr.co/videos/coverr-wind-turbines-in-madeira-island-56/1080p.mp4",
  "https://cdn.coverr.co/videos/coverr-yellow-excavator-working-on-site-2751/1080p.mp4",
  "https://cdn.coverr.co/videos/coverr-solar-panels-in-a-sunny-day-5431/1080p.mp4",
  "https://cdn.coverr.co/videos/coverr-welder-working-in-a-factory-5672/1080p.mp4",
  "https://cdn.coverr.co/videos/coverr-industrial-robot-arms-5231/1080p.mp4"
];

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
    badge: "PILLAR 01"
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
    badge: "PILLAR 02"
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
    badge: "PILLAR 03"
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
    badge: "PILLAR 04"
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
    badge: "PILLAR 05"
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
    badge: "PILLAR 06"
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
    badge: "PILLAR 07"
  },
  "consultancy": {
    bg: "bg-gradient-to-br from-fuchsia-50/90 to-purple-50/95 hover:from-fuchsia-500 hover:to-purple-600",
    border: "border-fuchsia-200/60 hover:border-transparent",
    iconBg: "bg-fuchsia-100 group-hover:bg-white/20",
    iconColor: "text-fuchsia-700 group-hover:text-white",
    titleColor: "text-fuchsia-950 group-hover:text-white",
    textColor: "text-fuchsia-900/80 group-hover:text-fuchsia-50",
    linkColor: "text-fuchsia-800 group-hover:text-white",
    hoverGlow: "hover:shadow-[0_15px_30px_rgba(217,70,239,0.35)]",
    accentBar: "bg-gradient-to-r from-fuchsia-500 to-purple-500",
    badge: "PILLAR 08"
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

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop py-32 overflow-hidden bg-surface"
      >
        {/* Background Slideshow */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ 
                backgroundImage: `url('${heroImages[currentImageIndex]}')` 
              }}
            >
              <video
                src={heroVideos[currentImageIndex]}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
                onCanPlay={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
                style={{ opacity: 0 }}
              />
            </motion.div>
          </AnimatePresence>
          {/* Modern overlay for a rich, premium dark feel (less opaque for high-vibrancy video visibility) */}
          <div className="absolute inset-0 bg-slate-950/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#091426]/20 via-transparent to-[#091426]/75" />
        </div>

        {/* Floating Ambient Glow Spheres (Drifting Gradients) */}
        <motion.div 
          animate={{ 
            x: [0, 50, -30, 0], 
            y: [0, -40, 50, 0],
            scale: [1, 1.15, 0.9, 1],
            rotate: [0, 90, 180, 360]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-[10%] left-[10%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-secondary/15 blur-[80px] md:blur-[120px] rounded-full pointer-events-none z-10"
        />
        <motion.div 
          animate={{ 
            x: [0, -60, 40, 0], 
            y: [0, 50, -40, 0],
            scale: [1, 0.85, 1.1, 1],
            rotate: [360, 270, 90, 0]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute bottom-[10%] right-[10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-primary/10 blur-[90px] md:blur-[130px] rounded-full pointer-events-none z-10"
        />
        <motion.div 
          animate={{ 
            x: [0, 40, -40, 0], 
            y: [0, 60, -30, 0],
            scale: [1, 1.1, 0.85, 1]
          }}
          transition={{ 
            duration: 22, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-[35%] right-[20%] w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-secondary/8 blur-[70px] md:blur-[100px] rounded-full pointer-events-none z-10"
        />
        
        <motion.div 
          className="relative z-20 max-w-4xl mx-auto flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Official Logo (Premium badge card preserving original pixel-perfect quality) */}
          <div className="mb-8 bg-white p-4 md:p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-white/20 flex items-center justify-center max-w-[280px] sm:max-w-[340px] md:max-w-[420px] hover:scale-[1.02] transition-transform duration-300">
            <img 
              className="h-20 sm:h-24 md:h-28 object-contain" 
              src="./logo_clean_white.png" 
              alt={`${companyData.name} Official Logo`} 
            />
          </div>
          
          {/* Main Title */}
          <h1 className="font-headline-lg text-4xl md:text-[56px] text-white mb-6 leading-tight uppercase font-bold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
            AURELIAN ANANTA <br/>
            <span className="text-accent">NEXUS PVT. LTD.</span>
          </h1>

          {/* Sub-taglines */}
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mb-12">
            <span className="text-slate-300 font-label-md text-xs md:text-sm tracking-[0.2em] uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">Engineering Tomorrow</span>
            <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
            <span className="text-slate-300 font-label-md text-xs md:text-sm tracking-[0.2em] uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">Powering Possibilities</span>
            <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
            <span className="text-slate-300 font-label-md text-xs md:text-sm tracking-[0.2em] uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">Delivering Excellence</span>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-5">
            <Link to="/services">
              <button className="w-full sm:w-auto bg-accent text-primary px-10 py-4 font-label-md text-label-md uppercase tracking-widest shadow-xl hover:shadow-accent/30 hover:bg-white hover:text-primary hover:-translate-y-0.5 transition-all cursor-pointer font-bold">
                Explore Our Services
              </button>
            </Link>
            <Link to="/contact">
              <button className="w-full sm:w-auto border-2 border-white text-white bg-transparent px-10 py-4 font-label-md text-label-md uppercase tracking-widest hover:bg-white/10 hover:-translate-y-0.5 transition-all cursor-pointer">
                Contact Us
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-surface-container-low px-margin-mobile md:px-margin-desktop relative overflow-hidden border-b border-outline-variant/30">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #001730 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        </div>

        <div className="max-w-container-max mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter items-center">
            
            {/* Left: Section Header & Introduction statement */}
            <motion.div 
              className="lg:col-span-4 text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-secondary font-label-md text-label-md tracking-widest mb-3 uppercase font-extrabold">
                OUR CREED
              </p>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-6 font-bold leading-tight">
                Pioneering the Future of Industry
              </h2>
              <p className="text-on-surface-variant text-body-lg leading-relaxed mb-8">
                At Aurelian Ananta Nexus, our operations are built upon a rock-solid foundation of architectural precision, technical mastery, and long-term sustainability.
              </p>
              <div className="h-1 w-20 bg-secondary rounded-full"></div>
            </motion.div>

            {/* Right: Vision & Mission Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Vision Card */}
              <motion.div 
                className="bg-white p-8 md:p-10 shadow-xl border-t-4 border-secondary rounded-2xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 text-left"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mb-6 border border-amber-100">
                  <span className="material-symbols-outlined text-secondary text-3xl">visibility</span>
                </div>
                <h3 className="font-headline-md text-xl text-primary font-bold mb-4">
                  Our Vision
                </h3>
                <p className="text-on-surface-variant text-body-md leading-relaxed">
                  {companyData.vision}
                </p>
              </motion.div>

              {/* Mission Card */}
              <motion.div 
                className="bg-white p-8 md:p-10 shadow-xl border-t-4 border-primary rounded-2xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 text-left"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                  <span className="material-symbols-outlined text-primary text-3xl">rocket_launch</span>
                </div>
                <h3 className="font-headline-md text-xl text-primary font-bold mb-4">
                  Our Mission
                </h3>
                <div className="space-y-4">
                  {Array.isArray(companyData.mission) ? (
                    companyData.mission.map((item, index) => (
                      <div key={index} className="flex items-start gap-3 text-on-surface-variant text-body-md leading-relaxed">
                        <span className="text-primary mt-1 text-base select-none">•</span>
                        <p>{item}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-on-surface-variant text-body-md leading-relaxed">
                      {companyData.mission}
                    </p>
                  )}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Core Services Preview Section */}
      <section className="py-24 bg-white px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <p className="text-secondary font-label-md text-label-md tracking-widest mb-3 uppercase">CORE CAPABILITIES</p>
              <h2 className="font-headline-lg text-headline-lg text-primary">Industrial &amp; Technical Solutions</h2>
            </div>
            <div className="h-[1px] flex-grow bg-outline-variant mx-8 mb-4 hidden md:block"></div>
            <p className="text-on-surface-variant font-body-lg max-w-sm">Specialized expertise across energy, construction, and heavy industrial operations globally.</p>
          </div>

          {/* Grid */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {servicesData.map((service) => {
              const theme = serviceThemes[service.id] || defaultTheme;
              return (
                <motion.div 
                  key={service.id}
                  variants={itemVariants}
                  className={`group relative overflow-hidden p-8 border ${theme.border} ${theme.bg} ${theme.hoverGlow} rounded-2xl transition-all duration-500 flex flex-col justify-between h-full`}
                >
                  {/* Colorful Top Accent Line */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${theme.iconBg}`}>
                        <span className={`material-symbols-outlined text-3xl group-hover:scale-110 transition-transform duration-500 ${theme.iconColor}`}>
                          {service.iconName}
                        </span>
                      </div>
                      <span className={`px-2.5 py-0.5 text-[10px] uppercase font-extrabold tracking-wider rounded-full border border-current ${theme.iconColor} ${theme.iconBg}`}>
                        {theme.badge}
                      </span>
                    </div>

                    <h3 className={`font-headline-sm text-xl mb-3 uppercase font-bold tracking-tight transition-colors duration-500 ${theme.titleColor}`}>
                      {service.title}
                    </h3>
                    <p className={`text-sm leading-relaxed transition-colors duration-500 ${theme.textColor}`}>
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="mt-8 pt-4 border-t border-outline-variant/30 relative z-10">
                    <Link 
                      to={`/services/${service.id}`} 
                      className={`font-label-md text-xs inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-300 font-bold uppercase tracking-wider ${theme.linkColor}`}
                    >
                      LEARN MORE <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
            
            {/* Added Project Consultancy Card */}
            {(() => {
              const theme = serviceThemes["consultancy"] || defaultTheme;
              return (
                <motion.div 
                  variants={itemVariants}
                  className={`group relative overflow-hidden p-8 border ${theme.border} ${theme.bg} ${theme.hoverGlow} rounded-2xl transition-all duration-500 flex flex-col justify-between h-full`}
                >
                  {/* Colorful Top Accent Line */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />

                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${theme.iconBg}`}>
                        <span className={`material-symbols-outlined text-3xl group-hover:scale-110 transition-transform duration-500 ${theme.iconColor}`}>
                          insights
                        </span>
                      </div>
                      <span className={`px-2.5 py-0.5 text-[10px] uppercase font-extrabold tracking-wider rounded-full border border-current ${theme.iconColor} ${theme.iconBg}`}>
                        {theme.badge}
                      </span>
                    </div>

                    <h3 className={`font-headline-sm text-xl mb-3 uppercase font-bold tracking-tight transition-colors duration-500 ${theme.titleColor}`}>
                      CONSULTANCY
                    </h3>
                    <p className={`text-sm leading-relaxed transition-colors duration-500 ${theme.textColor}`}>
                      Strategic advisory, structural calculations, and technical feasibility studies for complex industrial and renewable energy undertakings.
                    </p>
                  </div>
                  
                  <div className="mt-8 pt-4 border-t border-outline-variant/30 relative z-10">
                    <Link 
                      to="/services/consultancy" 
                      className={`font-label-md text-xs inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-300 font-bold uppercase tracking-wider ${theme.linkColor}`}
                    >
                      LEARN MORE <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                    </Link>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="bg-surface py-20 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
        <div className="max-w-container-max mx-auto">
          <motion.div 
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-[#091526]/95 to-[#050b14] text-white p-8 md:p-16 shadow-2xl border border-white/5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* World Map & Constellation Network Background */}
            <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-screen">
              <svg className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" fill="none">
                {/* Dotted grid / constellation network */}
                <path d="M 100,100 L 250,150 L 400,120 L 550,220 L 700,180 L 850,280" stroke="rgba(197, 160, 89, 0.4)" strokeWidth="1.5" strokeDasharray="5,5" />
                <path d="M 200,300 L 350,280 L 550,220 L 680,320 L 800,250" stroke="rgba(197, 160, 89, 0.4)" strokeWidth="1.5" strokeDasharray="5,5" />
                <path d="M 250,150 L 350,280 L 400,120 L 680,320" stroke="rgba(197, 160, 89, 0.4)" strokeWidth="1" strokeDasharray="3,3" />
                {/* Glowing cities/nodes */}
                <circle cx="100" cy="100" r="4" fill="#c5a059" />
                <circle cx="250" cy="150" r="5" fill="#c5a059" />
                <circle cx="400" cy="120" r="4" fill="#c5a059" />
                <circle cx="550" cy="220" r="6" fill="#c5a059" />
                <circle cx="680" cy="320" r="5" fill="#c5a059" />
                <circle cx="850" cy="280" r="4" fill="#c5a059" />
              </svg>
            </div>
            
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none grayscale invert mix-blend-screen">
              <div 
                className="w-full h-full bg-cover bg-center opacity-40" 
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCV1EIoYzF9eMys1wzxpVeQkUaw_uB_qNkF31an6nPkn7hL6ZLEofTEM_TuioTIwk55PooEi3siPAweg0FaZv91Z9OJ8Qt9mVfui7cdZlZCVSBJl0MKT6-fysw0yqtdW9znVmfDHkBrWMdiS6xoVI2Cakjud0lcZbrHRgziFnidxnYNuyNqezeuBfAvFh6xlbrQ2zlYVWlZeZXXYG0HyrYzhOqLM-iu1Re2hUAf_ZVMmKU98aXoOFviPuFlJpL75URK48AIGR9WlaPP')` }}
              ></div>
            </div>

            {/* Glowing Blobs */}
            <div className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
            <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <span className="text-accent font-label-md text-xs uppercase tracking-widest mb-4 block font-extrabold">
                GLOBAL SCALE
              </span>
              <h2 className="text-3xl md:text-5xl font-headline-lg font-bold mb-6 leading-tight text-white">
                Pioneering Industrial Operations Globally
              </h2>
              <p className="text-slate-300 text-body-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                Through strategic logistical corridors and multi-region deployment capabilities, we offer seamless operations across Pan-India, MENA, and international waters.
              </p>
              <div className="hairline-divider w-full max-w-xs mx-auto mb-12 bg-white/10"></div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
                {/* Stat 1: Solar */}
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative group p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-amber-400/50 hover:shadow-[0_15px_30px_rgba(245,158,11,0.15)] hover:bg-white/10 transition-all duration-500 flex flex-col items-center overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5 border border-amber-500/20 transition-all duration-500 group-hover:bg-amber-500 group-hover:border-transparent">
                    <span className="material-symbols-outlined text-amber-400 group-hover:text-white text-2xl transition-colors duration-500">
                      solar_power
                    </span>
                  </div>
                  <p className="text-3xl md:text-4xl font-headline-md text-white font-extrabold mb-2 tracking-tight group-hover:text-amber-400 transition-colors duration-500">
                    500MW+
                  </p>
                  <p className="text-[10px] font-label-md text-slate-400 uppercase tracking-widest font-extrabold text-center">
                    Solar Capacity
                  </p>
                </motion.div>

                {/* Stat 2: Heavy Machinery */}
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative group p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-orange-400/50 hover:shadow-[0_15px_30px_rgba(249,115,22,0.15)] hover:bg-white/10 transition-all duration-500 flex flex-col items-center overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-5 border border-orange-500/20 transition-all duration-500 group-hover:bg-orange-500 group-hover:border-transparent">
                    <span className="material-symbols-outlined text-orange-400 group-hover:text-white text-2xl transition-colors duration-500">
                      precision_manufacturing
                    </span>
                  </div>
                  <p className="text-3xl md:text-4xl font-headline-md text-white font-extrabold mb-2 tracking-tight group-hover:text-orange-400 transition-colors duration-500">
                    20+
                  </p>
                  <p className="text-[10px] font-label-md text-slate-400 uppercase tracking-widest font-extrabold text-center">
                    Heavy Machinery
                  </p>
                </motion.div>

                {/* Stat 3: Logistics */}
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative group p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_15px_30px_rgba(6,182,212,0.15)] hover:bg-white/10 transition-all duration-500 flex flex-col items-center overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5 border border-cyan-500/20 transition-all duration-500 group-hover:bg-cyan-500 group-hover:border-transparent">
                    <span className="material-symbols-outlined text-cyan-400 group-hover:text-white text-2xl transition-colors duration-500">
                      monitoring
                    </span>
                  </div>
                  <p className="text-3xl md:text-4xl font-headline-md text-white font-extrabold mb-2 tracking-tight group-hover:text-cyan-400 transition-colors duration-500">
                    98.5%
                  </p>
                  <p className="text-[10px] font-label-md text-slate-400 uppercase tracking-widest font-extrabold text-center">
                    Logistics Uptime
                  </p>
                </motion.div>

                {/* Stat 4: Labor Standard */}
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative group p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-emerald-400/50 hover:shadow-[0_15px_30px_rgba(16,185,129,0.15)] hover:bg-white/10 transition-all duration-500 flex flex-col items-center overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 border border-emerald-500/20 transition-all duration-500 group-hover:bg-emerald-500 group-hover:border-transparent">
                    <span className="material-symbols-outlined text-emerald-400 group-hover:text-white text-2xl transition-colors duration-500">
                      verified
                    </span>
                  </div>
                  <p className="text-3xl md:text-4xl font-headline-md text-white font-extrabold mb-2 tracking-tight group-hover:text-emerald-400 transition-colors duration-500">
                    SA 8000
                  </p>
                  <p className="text-[10px] font-label-md text-slate-400 uppercase tracking-widest font-extrabold text-center">
                    Labor Standard
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-surface-container-low py-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden border-t border-outline-variant/30">
        <div className="max-w-container-max mx-auto">
          <motion.div 
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-[#0b2447] text-white p-8 md:p-16 shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Decorative background grid and glow blobs */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
              <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "30px 30px" }}></div>
            </div>
            <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="max-w-2xl text-left">
                <span className="text-secondary font-label-md text-xs uppercase tracking-widest mb-4 block font-extrabold">
                  Industrial Partnership
                </span>
                <h2 className="text-3xl md:text-5xl font-headline-lg font-bold mb-4 leading-tight">
                  Ready to Partner for Industrial Success?
                </h2>
                <p className="text-white/80 text-body-md md:text-lg leading-relaxed">
                  Let our technical experts help size your operations, supply critical spare parts, or deploy engineering utility solar programs.
                </p>
              </div>
              
              <Link to="/contact" className="shrink-0 w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-accent text-primary px-10 py-5 font-label-md text-xs uppercase tracking-widest hover:bg-white hover:text-primary hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 active:scale-95 cursor-pointer font-extrabold rounded-xl flex items-center justify-center gap-2">
                  Initiate Discussion <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
