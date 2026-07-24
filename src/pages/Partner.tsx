import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { companyData } from "../data/companyData";

export default function Partner() {
  const capabilities = [
    {
      id: "hemm",
      title: "Heavy Machinery",
      domain: "HEMM OPERATIONS",
      desc: "Expert operations, maintenance, and high-quality spare parts supply for Heavy Earth Moving Machinery in large-scale mining and excavation projects.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBB7G-4-geb7WeyBaGcfMAUoFmj0IADD9gfv3ZD9fUOo4CZMn2D8Sgsxdd3LVnEMhhD_UT-1MKGhIjgaUYFZxRVG1BX1mrRDWDcHzbAwz8ciin1LmnQV-1lzT_HCqWHJIO2bW0Wf5XOb_W4S20LbeI9QqpYgk0uPAS8b2rl777ysEYqkMyvvdo5fH9CPKxv7K-n71gfP5-Be5z8vDlti7PMH42sL8aOo5FQHT8Hf2P5Fa1xeZzCsnd6LnewzX-FIGKI-GIAp1MeQuFT",
      alt: "A colossal yellow excavating machine working in a deep open-pit mine."
    },
    {
      id: "solar-epc",
      title: "Solar EPC",
      domain: "RENEWABLES",
      desc: "Full-cycle Engineering, Procurement, and Construction services for utility-scale solar energy installations worldwide.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOYX11Tu0bYqOH5_TqPNcZ6sGkUA-IAofJ4ccK2u6fcQStV9_2OoXJ7Ri2HdZ8Xpop0UO_EoWCG8sV2Dv0WwLaVk0oIA1TfLkdj8Qo-Cxwng4DIsjQR_smRxSt00YEpMewa7uCdvr_uruxoPHeAZkgIGyFBYGvcqvYQVDqi99eDVgMuVAPRmbrFyfMPyAwVicaoOg7hteoqdrMp91afmEWIwIdiO5jjasf0uXmXGELIlmuCgJlmdyyu7db26KzXHTEx7DTdQ5r4Byo",
      alt: "A vast landscape of perfectly aligned solar panel arrays catching the golden light."
    },
    {
      id: "civil-construction",
      title: "Civil Construction",
      domain: "INFRASTRUCTURE",
      desc: "Advanced infrastructure development and structural engineering projects for modern urban and industrial growth.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSvNRxeIVmbA6hdqTa2jjMt6pps4DgBNoJT6yR_RqPOU8lxrrnXadjei8gYs-6jzEwzk6yIyz5gwPZsTycS3GrBclasHbDm67TE4CowiGe0JBJVj_mHEw-1mJX0y1k5fnXseDGexsm7kmllRoHoZUq3_6EQCsxoeTcQI3VIgCuolpKlYCxrdk1yfYiMNVqs2Wxt9vGt2tFC1jb7sOmcT2rd8mKuI5NfysfQEZk9q7KXEZCG31wtCKYpbtLA8pKfg-SZ6uxZHDwgZWc",
      alt: "An intricate urban construction site featuring elevated highways and complex structural frameworks."
    },
    {
      id: "manpower",
      title: "Manpower Management",
      domain: "OPERATIONS",
      desc: "Strategic skilled labor sourcing and comprehensive operational management for specialized industrial missions.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDT0W4A_PwizLpAout8gwL_CWXkA6jvxV5spc2Cj9tzQnIKcntH1Dm5l753ION7k8pJSP_HMqZVrWYbsjIh08UgVf7yKYws7w-DApqXwzeeoXfCGErd2PFoA0XiyNQj4VafhTlxW1Y3E5j-CpzYhbNypOoqFlxBlQZqZwW36RHwgN9mzuoSJMG-mldSUzld71XkyjmvGKACXM6xhDqj85Z7Wi_NVriDMD0of8-94B6H_A6sj64JPcLCGf2WdImxYO7KZdViRRed5UgQ",
      alt: "A professional team reviewing complex blueprints in modern collaborative workspace."
    },
    {
      id: "renewable-energy",
      title: "Renewable Energy",
      domain: "FUTURE ENERGY",
      desc: "Innovative wind and hydro power integration strategies designed for long-term ecological and economic viability.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpXpKf4Zf8iXeBJyGbpD9gNHOEOEr_XQLKgyoZf-myaKEC39VyhaxT8vj-Rx7J8-NNhG4JYhXJ-4rckx_AQQ5Qz70uwNv1KL3KIfMqTxzMPlIvgppO2EZLXVYx0qZlnzMqnfPZgeM5wAdIdHpW9nYoGoYzTZd7w32U9NNohcJWVlxlgeXD0xOcx6X5_TaVRYfMg9Cp7pzMUfKlG3Ambof749D65QyoSPwpIVo25fRyHoPhvYfPR-80kpFmoug5VthLeeO0rJlxfaoT",
      alt: "A serene landscape featuring massive white wind turbines and solar panels."
    },
    {
      id: "trading",
      title: "Trading & Logistics",
      domain: "SUPPLY CHAIN",
      desc: "Global procurement of earthmoving & mining spares, industrial commodities, and high-performance equipment across complex international borders.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLoybz67A_CxZaFXLTCicLJsWhoMw1PbxEx2m1s2bhksAvBKEdSN1MCHtxvXVqbUf51COd4No9qbCDZhyFJj2NTfkdj89zVFhIPZUQZ8JNifrIiMWKDk-Oh4RoFku3Aypg4tXCFjTKKJOU1WGEZUXrNd6qibKDPrL85aWXxPKzR2bARLGVj_UBGxh1YXD5hOUsE7wjxE0ivtwxyf-S5Ped4MlyxbER3TuypWgqC2O3l1E6dVOLJG8XqMICTsNC1jS-dfMUn9jsB9Wy",
      alt: "A cinematic wide shot of a bustling global shipping port at sunset."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background pt-20">
      {/* Hero Banner Section */}
      <section className="relative min-h-[75vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url('${companyData.bannerUrl}')` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/30 z-10"></div>
        </div>

        <div className="relative z-20 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full py-24 text-left text-white">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-label-md text-label-md mb-4 block uppercase tracking-widest">
              Global Partnership Program
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline-lg mb-6 font-bold leading-tight">
              Partner with Excellence
            </h1>
            <p className="text-white/90 text-body-lg leading-relaxed mb-10">
              Join Aurelian Ananta Nexus in building the industrial infrastructure of tomorrow. We offer end-to-end solutions across energy, construction, and heavy industry.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('partner-portal')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-accent text-primary font-label-md px-8 py-4 uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all font-bold cursor-pointer rounded-lg shadow-lg shadow-accent/20"
              >
                Initiate Partnership
              </button>
              <Link to="/services">
                <button className="border border-white/30 text-white hover:bg-white/10 font-label-md px-8 py-4 uppercase tracking-widest backdrop-blur-sm active:scale-95 transition-all cursor-pointer rounded-lg">
                  View Credentials
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities Bento */}
      <section className="py-24 bg-white border-b border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 border-l-4 border-secondary pl-6 text-left">
            <h2 className="text-3xl font-headline-md text-primary mb-3 font-bold">Core Capabilities</h2>
            <p className="text-on-surface-variant max-w-xl text-body-lg">
              Comprehensive engineering and operational services tailored for high-stakes industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((cap, idx) => (
              <motion.div 
                key={idx}
                className="group bg-surface-container-low border border-outline-variant/60 hover:-translate-y-1 transition-all duration-300 shadow-sm flex flex-col justify-between rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <div>
                  <div className="aspect-video overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10 animate-fade-in"></div>
                    <img 
                      src={cap.img} 
                      alt={cap.alt} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8 text-left">
                    <span className="text-label-sm font-label-sm text-secondary mb-3 block font-bold tracking-wider uppercase">
                      {cap.domain}
                    </span>
                    <h3 className="text-xl font-headline-sm mb-4 font-bold text-primary">
                      {cap.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </div>

                <div className="px-8 pb-8 text-left">
                  <Link to={`/services/${cap.id}`} className="inline-flex items-center gap-2 text-label-md font-label-sm text-primary hover:text-secondary transition-colors font-bold">
                    LEARN MORE <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us Column Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full border-l border-t border-white/20 rotate-45 transform translate-x-1/2"></div>
        </div>
        
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-headline-md font-bold mb-4">Why Partner With Us?</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 border border-white/10 backdrop-blur-sm rounded-xl">
              <span className="material-symbols-outlined text-4xl text-accent mb-6">public</span>
              <h4 className="text-xl font-headline-sm mb-4 font-bold">Global Reach</h4>
              <p className="text-white/80 text-body-md leading-relaxed">
                Our logistics network spans continents, ensuring reliable procurement and deployment in any territory.
              </p>
            </div>
            
            <div className="text-center p-8 border border-white/10 backdrop-blur-sm rounded-xl">
              <span className="material-symbols-outlined text-4xl text-accent mb-6">precision_manufacturing</span>
              <h4 className="text-xl font-headline-sm mb-4 font-bold">Technical Expertise</h4>
              <p className="text-white/80 text-body-md leading-relaxed">
                Rigorously trained engineers and operation managers bring architectural precision to every industrial project.
              </p>
            </div>
            
            <div className="text-center p-8 border border-white/10 backdrop-blur-sm rounded-xl">
              <span className="material-symbols-outlined text-4xl text-accent mb-6">verified</span>
              <h4 className="text-xl font-headline-sm mb-4 font-bold">Reliable Delivery</h4>
              <p className="text-white/80 text-body-md leading-relaxed">
                A legacy of punctuality and performance in high-stakes environments where every second counts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form & Address */}
      <section id="partner-portal" className="py-24 bg-white relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column info */}
            <div className="text-left">
              <span className="text-secondary font-label-md text-label-md mb-4 block uppercase tracking-widest">
                Connect with Us
              </span>
              <h2 className="text-4xl font-headline-lg text-primary mb-6 font-bold leading-tight">
                Become a Partner in Industrial Excellence
              </h2>
              <p className="text-on-surface-variant text-body-lg leading-relaxed mb-12">
                We are seeking ambitious organizations to collaborate on global infrastructure and energy initiatives. Reach out directly to initiate vendor registration or bid support.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1">corporate_fare</span>
                  <div>
                    <h5 className="font-bold text-primary text-base">Head Office</h5>
                    <p className="text-on-surface-variant text-sm mt-1">{companyData.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1 shrink-0">mail</span>
                  <div className="min-w-0 flex-1">
                    <h5 className="font-bold text-primary text-base">Partnership Inquiry</h5>
                    <p className="text-on-surface-variant text-sm mt-1 break-all">
                      <a href={`mailto:${companyData.partnerEmail}`} className="hover:underline text-secondary font-semibold">
                        {companyData.partnerEmail}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Strategic Alliance Portal */}
            <div className="bg-white p-8 md:p-12 shadow-2xl border border-outline-variant rounded-2xl text-left flex flex-col justify-between h-full min-h-[380px]">
              <div>
                <h3 className="text-xl font-headline-sm mb-6 font-bold text-primary border-l-4 border-secondary pl-4">
                  Alliance Portal
                </h3>
                <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">
                  To register your organization for tenders, vendor panels, or collaborative energy bids, please transmit your corporate profile, capability statement, and license certificates directly to our business development desk.
                </p>
                <div className="space-y-4 my-8 bg-surface-container-low p-6 rounded-lg border border-outline-variant/30">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-base">done</span>
                    <span className="text-primary font-semibold text-xs uppercase tracking-wider">Turnkey Project Collaboration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-base">done</span>
                    <span className="text-primary font-semibold text-xs uppercase tracking-wider">OEM Supply Panel Integration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-base">done</span>
                    <span className="text-primary font-semibold text-xs uppercase tracking-wider">Joint Engineering Ventures</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Component Supply Chain Section */}
      <section className="py-24 border-t border-outline-variant bg-[#f1f4f6]">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-left">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3FY74r3yBFKUohyYGGiTenZ6C6zNrq2P3Oj8YKrVZmCslxYRHWD9CuX2BFy7cGMWqrU0sB2PSJF0llea0zvA3g1w4IwMsoHrWbxNGLlxfTB4Tlfg1D7C5lHmdorGg4ND4kPIfGIKuXD88kGhC6wSUBKgGlWTXPLQrP-F5Cw3scsknNB3UDsaVlg0QILuQn03POxlTkXdUXGhdUKXKVqQL_YZZ_yqLz-jlM6t3gaDqaKMB2Ka4qh9kSAUJUVBQ43pTHKXTBj39q8U1" 
              alt="organized rows of heavy machinery spare parts and components on high-quality metal shelving" 
              className="w-full lg:w-1/2 h-80 object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700 rounded-sm"
              loading="lazy"
            />
            
            <div className="max-w-xl">
              <h3 className="text-3xl font-headline-md text-primary mb-6 font-bold">
                Component Supply Chain &amp; Sourcing Footprint
              </h3>
              <p className="text-body-md text-on-surface-variant mb-4 leading-relaxed font-body-md">
                Aurelian Ananta Nexus Pvt. Ltd. has extensive experience in supplying spare parts for mining and earthmoving equipment. Previously, we successfully executed mining spare parts supply projects in Indonesia and Australia.
              </p>
              <p className="text-body-md text-on-surface-variant mb-8 leading-relaxed font-body-md">
                Currently, we have expanded our focus to the Indian market and are actively undertaking projects across India. At the same time, we continue to work with our trusted partners in Australia for the supply of high-quality spare parts for earthmoving and mining machinery, ensuring reliable products and timely deliveries.
              </p>
              <Link to="/services/spare-parts">
                <button className="border-b-2 border-primary text-primary font-label-md pb-1 hover:text-secondary hover:border-secondary transition-all font-bold cursor-pointer">
                  EXPLORE INVENTORY
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
