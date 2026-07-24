import { motion } from "framer-motion";
import { leadershipData, creedData } from "../data/leadershipData";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[550px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBeBR7WHuu5OPUaKHfRJJ4RdoCvf1bJEraK1EFYJQu9vdiUBHCiXhUMWFM22P2FWABP26xj3R8wtMnjep7Uv2Qxdrw1-XcmumBCoOtktmcPK0f8MFTd-IwaOTcCNK5gGXFmGARPxLF2OaNZAt-_q7hhExNNQ9jYEvBLrZ4JcyB2sI_ESUzy1b9abFvu-08vrxWGYF-DPe3_sjuwOqLVknaU7F8-9u4yyaTrqvqCu2NDIa7WawyIcA0WdScnL9JnmYyIzaed9hCVVLv9')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-left text-white">
          <motion.div 
            className="max-w-3xl"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-accent font-label-md text-label-md uppercase tracking-[0.2em] mb-4 block">
              Leadership
            </span>
            <h1 className="font-headline-lg text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight font-bold">
              Guided by Excellence, <br/>Driven by Vision.
            </h1>
            <p className="text-white/80 text-body-lg font-body-lg leading-relaxed max-w-2xl">
              At Aurelian Ananta Nexus, our leadership team bridges the gap between ambitious engineering and sustainable legacy. We lead with precision, integrity, and a commitment to global excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story & Operations Section */}
      <section className="py-24 bg-white border-b border-outline-variant relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left: About Us copy from Notebook Page 1 & Name meaning */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-secondary font-label-md text-label-md uppercase tracking-[0.2em] mb-2 block font-bold">
                About Our Company
              </span>
              <h2 className="text-3xl md:text-4xl font-headline-md text-primary font-bold leading-tight">
                Established in Mumbai, Maharashtra (2026)
              </h2>
              <p className="text-on-surface-variant text-body-lg leading-relaxed">
                M/s Aurelian Ananta Nexus Pvt Ltd was established in Mumbai, Maharashtra, India in the year 2026. 
                At Aurelian Ananta Nexus, we believe <strong>growth has no limits</strong>.
              </p>
              
              {/* Meaning of the Name */}
              <div className="bg-surface-container-low p-6 border-l-4 border-secondary rounded-r-xl space-y-3 shadow-sm">
                <h3 className="font-headline-sm text-lg font-bold text-primary">
                  The Essence of Our Name
                </h3>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary font-bold mt-1 text-xs">◆</span>
                    <span><strong>"Aurelian"</strong> stands for Golden.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary font-bold mt-1 text-xs">◆</span>
                    <span><strong>"Ananta"</strong> means Infinite.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary font-bold mt-1 text-xs">◆</span>
                    <span><strong>"Nexus"</strong> is the connection that binds people, ideas, and opportunities.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Company Core from Notebook Page 2 & Global Sourcing / Operations */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-on-surface-variant text-body-lg leading-relaxed lg:pt-8">
                We are a platform built to connect businesses, innovators, and communities to create lasting value. 
                Our mission is to bridge the gap between vision and reality.
              </p>
              
              <p className="text-on-surface-variant text-body-lg leading-relaxed">
                With a foundation of trust, transparency, and excellence, Aurelian Ananta Nexus brings together global perspectives with local expertise. 
                We don't just build projects; we build relationships, ecosystems, and futures that are infinite in possibility.
              </p>

              {/* Sourcing and supply statement from the user */}
              <div className="bg-primary/5 p-6 border border-primary/10 rounded-xl space-y-3">
                <h4 className="text-primary font-bold text-base flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">explore</span>
                  Global Experience &amp; Local Focus
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Aurelian Ananta Nexus Pvt. Ltd. has extensive experience in supplying spare parts for mining and earthmoving equipment. Previously, we successfully executed mining spare parts supply projects in Indonesia and Australia.
                </p>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Currently, we have expanded our focus to the Indian market and are actively undertaking projects across India. At the same time, we continue to work with our trusted partners in Australia for the supply of high-quality spare parts for earthmoving and mining machinery, ensuring reliable products and timely deliveries.
                </p>
              </div>

              {/* Purpose & Promise Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-5 border border-outline-variant rounded-xl bg-surface-container-low shadow-sm">
                  <h4 className="text-xs uppercase font-extrabold text-secondary tracking-wider mb-2">Our Purpose</h4>
                  <p className="text-sm font-bold text-primary">To create connections that transform.</p>
                </div>
                <div className="p-5 border border-outline-variant rounded-xl bg-surface-container-low shadow-sm">
                  <h4 className="text-xs uppercase font-extrabold text-primary tracking-wider mb-2">Our Promise</h4>
                  <p className="text-sm font-bold text-primary">Golden opportunities, infinite growth.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Executive Profiles (Blueprint Background) */}
      <section className="py-24 blueprint-bg border-b border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          {leadershipData.map((leader, leaderIndex) => (
            <div 
              key={leaderIndex} 
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter items-start ${leaderIndex > 0 ? "mt-24 pt-24 border-t border-outline-variant/60" : ""}`}
            >
              {/* Profile Card */}
              <motion.div 
                className="lg:col-span-5 bg-white border border-outline-variant p-6 md:p-8 relative shadow-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[3/4] w-full mb-8 relative overflow-hidden bg-gradient-to-br from-primary via-[#091526] to-secondary flex items-center justify-center border border-outline-variant/30">
                  {leader.imageUrl ? (
                    <img 
                      className="w-full h-full object-cover" 
                      src={leader.imageUrl} 
                      alt={`Studio portrait of ${leader.name}`} 
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 select-none">
                      <div className="w-24 h-24 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mb-4 shadow-lg shadow-accent/10">
                        <span className="text-accent text-3xl font-headline font-bold uppercase tracking-wider">
                          {leader.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-white/60 text-[10px] tracking-widest uppercase font-semibold">Board of Directors</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 bg-primary px-5 py-3">
                    <p className="text-white font-label-md text-xs uppercase tracking-widest">
                      {leader.role}
                    </p>
                  </div>
                </div>
                
                <h2 className="text-3xl font-headline-md text-primary mb-6 font-bold">
                  {leader.name}
                </h2>
                
                <div className="space-y-4 pt-6 border-t border-outline-variant/60">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary shrink-0 mt-0.5">mail</span>
                    <a href={`mailto:${leader.email}`} className="font-label-md text-label-md text-on-surface hover:text-secondary hover:underline transition-colors break-all">
                      {leader.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary shrink-0 mt-0.5">location_on</span>
                    <span className="font-label-md text-label-md text-on-surface leading-relaxed text-left break-words">
                      {leader.location}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Bio & Philosophy details */}
              <motion.div 
                className="lg:col-span-7 flex flex-col justify-center h-full text-left"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="mb-10">
                  <h3 className="text-2xl font-headline-sm text-primary mb-6 font-bold border-b border-outline-variant/40 pb-4">
                    {leader.bioTitle}
                  </h3>
                  {leader.bioParagraphs.map((para, paraIndex) => (
                    <p 
                      key={paraIndex} 
                      className="text-body-lg text-on-surface-variant mb-6 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Philosophy Quote */}
                  <div className="p-6 bg-surface-container-low border-l-4 border-secondary shadow-sm">
                    <h4 className="font-label-md text-label-md uppercase text-secondary mb-3 font-bold">
                      Philosophy
                    </h4>
                    <p className="text-body-md italic text-on-surface-variant leading-relaxed">
                      "{leader.philosophy}"
                    </p>
                  </div>
                  
                  {/* Core focus areas */}
                  <div className="p-6 bg-surface-container-low border-l-4 border-primary shadow-sm">
                    <h4 className="font-label-md text-label-md uppercase text-primary mb-3 font-bold">
                      Focus Areas
                    </h4>
                    <ul className="text-body-md space-y-2 text-on-surface-variant">
                      {leader.focusAreas.map((area, focusIndex) => (
                        <li key={focusIndex} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0"></span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* The Nexus Creed Principles */}
      <section className="py-24 bg-white">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <div className="mb-16">
            <span className="text-secondary font-label-md text-label-md uppercase tracking-[0.2em] mb-3 block">
              Our Principles
            </span>
            <h2 className="font-headline-md text-3xl md:text-4xl text-primary font-bold">
              The Nexus Creed
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {creedData.map((creed, creedIndex) => (
              <motion.div 
                key={creedIndex}
                className="group p-8 bg-surface border border-outline-variant hover:border-secondary transition-all duration-300 text-left shadow-sm flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: creedIndex * 0.15, duration: 0.5 }}
              >
                <div>
                  <div className="mb-6 h-1 w-12 bg-secondary group-hover:w-full transition-all duration-500"></div>
                  <h3 className="font-headline-sm text-xl md:text-2xl mb-4 text-primary font-bold">
                    {creed.title}
                  </h3>
                  <p className="text-on-surface-variant font-body-md leading-relaxed">
                    {creed.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
