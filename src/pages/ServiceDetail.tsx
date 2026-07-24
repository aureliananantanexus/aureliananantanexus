import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { servicesData } from "../data/servicesData";

// Expanded detail dataset matching the pillars
interface DetailContent {
  subtitle: string;
  detailDescription: string;
  stats: { label: string; value: string }[];
  features: string[];
  longText: string;
}

const serviceDetails: Record<string, DetailContent> = {
  "hemm": {
    subtitle: "Precision Operations & Heavy Infrastructure Support",
    detailDescription: "Providing high-availability heavy machinery operations, fleet management, and certified maintenance. We deploy state-of-the-art loaders, dumpers, and excavators for large-scale mining and infrastructure projects worldwide.",
    stats: [
      { label: "Availability", value: "95% Uptime Guarantee" },
      { label: "Fleet Size", value: "150+ Heavy Assets" },
      { label: "Certified Operators", value: "250+ Personnel" }
    ],
    features: [
      "Preventative Lifecycle Maintenance",
      "GPS-Enabled Telematics & Fleet Monitoring",
      "ISO 9001:2015 Safety Standards",
      "On-Site Mobile Workshop Deployment"
    ],
    longText: "Aurelian Ananta Nexus offers end-to-end heavy equipment leasing and operations. Our fleet is equipped with advanced telemetry to monitor payload efficiency, fuel utilization, and preventative maintenance triggers. We minimize site downtime by positioning mobile workshop units directly at client sites, backed by a robust supply of OEM components."
  },
  "spare-parts": {
    subtitle: "OEM Spares & Enterprise Supply Chain Management",
    detailDescription: "Aurelian Ananta Nexus Pvt. Ltd. has extensive experience in supplying spare parts for mining and earthmoving equipment. Previously, we successfully executed mining spare parts supply projects in Indonesia and Australia.",
    stats: [
      { label: "Delivery Lead Time", value: "Under 48 Hours" },
      { label: "Catalog Items", value: "50,000+ SKU Registry" },
      { label: "Quality Assurance", value: "100% OEM Inspected" }
    ],
    features: [
      "Sourcing high-quality spare parts from Canada, USA, China, South Korea, and Australia",
      "Specialized in Hydraulic Pumps, Generators, Transformers & DG Sets",
      "OEM parts for dumpers, trucks, draglines, shovels, excavators, and dozers",
      "Official support for top brands: Caterpillar, Komatsu, Hitachi, Volvo, Doosan, etc."
    ],
    longText: "Currently, we have expanded our focus to the Indian market and are actively undertaking projects across India. At the same time, we continue to work with our trusted partners in Australia for the supply of high-quality spare parts for earthmoving and mining machinery, ensuring reliable products and timely deliveries. We are a leading Importer & Exporter of Spares sourced globally from countries like Canada, South Korea, China, the Middle East, etc. We deal in top industrial brands including Caterpillar, Komatsu, Hitachi, Doosan, Hyundai, Greaves, Bomag, Kobelco, Volvo, Liugong, Ingersoll, Liebherr, JLG, Daewoo, Kato, Escorts, Ace, Nissan, Toyota, L&T, JCB, Xgma, Hamm, and Atlas Copco. Our specialized inventory includes all types of Hydraulic Pumps, Generators, Transformers, and DG sets, supporting coal mine mobile vehicles, trucks, dumpers, draglines, shovels, drills, excavators, dozers, and graders."
  },
  "manpower": {
    subtitle: "Specialized Technical Personnel & Engineering Deployment",
    detailDescription: "Deploying highly vetted industrial engineers, site managers, safety officers, and heavy equipment operators. We ensure compliant, efficient, and skilled workforce integration for complex infrastructure.",
    stats: [
      { label: "Safety Standard", value: "Zero-Incident Culture" },
      { label: "Staff Registry", value: "1,200+ Professionals" },
      { label: "Retention Rate", value: "94% Year-over-Year" }
    ],
    features: [
      "Rigorous Technical Training & Certification",
      "SA 8000 Compliance Auditing",
      "On-Site HR & Payroll Administration",
      "Multi-lingual Field Supervision"
    ],
    longText: "We bridge the talent gap in specialized engineering fields by providing certified professionals for high-hazard projects. Our workforce is continually trained in modern industrial safety protocols, ensuring seamless compliance with international labor and operation standards, minimizing liability and boosting efficiency."
  },
  "trading": {
    subtitle: "Industrial Procurement & International Commodities Trading",
    detailDescription: "Facilitating cross-border procurement of industrial commodities, structural steels, and machinery. We navigate tariff regulations, freight logistics, and trade finance.",
    stats: [
      { label: "Annual Volume", value: "$85M+ Transacted" },
      { label: "Global Ports reached", value: "32 Ports" },
      { label: "Partner Networks", value: "18 Countries" }
    ],
    features: [
      "Structured Trade Finance & Credit Lines",
      "End-to-End Maritime Cargo Logistics",
      "Vetted Supplier Verification Programs",
      "Customs Clearance & Tariff Compliance"
    ],
    longText: "Our trade facilitation division ensures cost-efficient procurement by sourcing bulk commodities directly from primary producers. We coordinate multi-modal shipping, customs clearance, and local compliance, delivering turnkey supply solutions straight to your laydown yard or industrial plant."
  },
  "civil-construction": {
    subtitle: "Structural Engineering & Industrial Infrastructure Development",
    detailDescription: "Executing high-durability concrete works, foundation engineering, and heavy industrial site development. We construct processing plants, logistics parks, and site laydowns.",
    stats: [
      { label: "Projects Completed", value: "45+ Industrial Hubs" },
      { label: "Concrete Poured", value: "1.2M Cubic Meters" },
      { label: "Design Accuracy", value: "BIM Level 3 Compliant" }
    ],
    features: [
      "Electrical Works & Plumbing contracting",
      "Civil Construction work, Designing & Fabrication",
      "Interior & Exterior infrastructure services",
      "Procurement, supply, and commissioning of Civil Works"
    ],
    longText: "Our civil division is engaged in providing various kinds of civil construction services that include Electrical Works, Plumbing Contractors, Civil Construction work, Designing, Fabrication and Layering Service, as well as high-end Interior and Exterior services. Primarily, we deal with functional areas including the procurement, supply, and commissioning of Civil Works, working with the highest precision."
  },
  "renewable-energy": {
    subtitle: "Wind, Hydro, & Hybrid Power System Integration",
    detailDescription: "Engineering utility-scale wind farms, run-of-the-river hydro systems, and hybrid storage arrays. We conduct resource assessment, grid-interconnect engineering, and balance-of-plant works.",
    stats: [
      { label: "Clean Power Yield", value: "1.2 GW Installed" },
      { label: "Carbon Avoided", value: "2.4M Tons Annually" },
      { label: "Hybrid Storage", value: "250 MWh Commissioned" }
    ],
    features: [
      "Electrical & Electronic Devices Supply",
      "Energy Saving Devices & Transformers",
      "Renewable Energy Component Parts & Spares",
      "High-Voltage Grid Substation Design"
    ],
    longText: "We transition industrial clients away from fossil reliance by integrating clean hybrid microgrids. Our engineering teams design substation and transmission paths that comply with utility interconnection standards, enabling stable feed-in and maximum carbon credit yields under compliance pathways. We lead in the Procurement, Supply, Installation, commissioning, and maintenance of all types of electrical and electronic devices, energy-saving devices, and all types of Transformers for Power Plants or solar PV systems, along with renewable energy component parts, accessories, and spares."
  },
  "solar-epc": {
    subtitle: "Utility-Scale Solar PV Turnkey Projects",
    detailDescription: "Providing turnkey engineering, procurement, and construction (EPC) services for ground-mounted solar arrays. We handle feasibility, structural racking, tracker integration, and commissioning.",
    stats: [
      { label: "Solar Capacity", value: "500MW+ Installed" },
      { label: "Operating Efficiency", value: "98.5% Plant Uptime" },
      { label: "Performance Ratio", value: "84%+ Average PR" }
    ],
    features: [
      "Utility-Scale Transformers & Solar PV Systems",
      "Bifacial Module & Tracker Optimization",
      "Turnkey Substation & SCADA Setup",
      "Renewable Energy Component Parts & Accessories"
    ],
    longText: "Our utility-scale solar program is built on maximizing levelized cost of energy (LCOE). We deploy smart horizontal single-axis trackers and bifacial modules, yielding up to 25% more energy than fixed-tilt systems. Every plant is integrated with real-time SCADA monitoring to dispatch maintenance teams instantly. We lead in the Procurement, Supply, Installation, commissioning, and maintenance of all types of electrical and electronic devices, energy-saving devices, and all types of Transformers for Power Plants or solar PV systems."
  },
  "consultancy": {
    subtitle: "Technical Feasibility, Calculations & Strategic Advisory",
    detailDescription: "Providing professional engineering studies, structural loading calculations, financial modeling, and regulatory pathfinding for complex infrastructure projects.",
    stats: [
      { label: "Studies Performed", value: "200+ Feasibility Reports" },
      { label: "Client Savings", value: "$14M in Design Optimization" },
      { label: "Regulatory Approvals", value: "100% Success Rate" }
    ],
    features: [
      "Finite Element Structural Analysis",
      "CapEx & OpEx Financial Modeling",
      "Environmental Impact Assessment (EIA)",
      "Technical Due Diligence for Lenders"
    ],
    longText: "Our consulting desk provides the engineering rigor and regulatory strategy needed to de-risk capital-intensive projects. We deliver fully stamped calculations, structural validation models, and bankable feasibility reports that satisfy both international lenders and local permitting bodies."
  }
};

const serviceThemes: Record<string, {
  bg: string;
  border: string;
  iconBg: string;
  iconColor: string;
  titleColor: string;
  accentBar: string;
}> = {
  "hemm": {
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-200",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
    titleColor: "text-amber-950",
    accentBar: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
  "spare-parts": {
    bg: "from-cyan-50 to-blue-50",
    border: "border-cyan-200",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-700",
    titleColor: "text-cyan-950",
    accentBar: "bg-gradient-to-r from-cyan-500 to-blue-500",
  },
  "manpower": {
    bg: "from-emerald-50 to-teal-50",
    border: "border-emerald-200",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
    titleColor: "text-emerald-950",
    accentBar: "bg-gradient-to-r from-emerald-500 to-teal-500",
  },
  "trading": {
    bg: "from-indigo-50 to-purple-50",
    border: "border-indigo-200",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-700",
    titleColor: "text-indigo-950",
    accentBar: "bg-gradient-to-r from-indigo-500 to-purple-500",
  },
  "civil-construction": {
    bg: "from-rose-50 to-red-50",
    border: "border-rose-200",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-700",
    titleColor: "text-rose-950",
    accentBar: "bg-gradient-to-r from-rose-500 to-red-500",
  },
  "renewable-energy": {
    bg: "from-green-50 to-emerald-50",
    border: "border-green-200",
    iconBg: "bg-green-100",
    iconColor: "text-green-700",
    titleColor: "text-green-950",
    accentBar: "bg-gradient-to-r from-green-500 to-emerald-500",
  },
  "solar-epc": {
    bg: "from-orange-50 to-amber-50",
    border: "border-orange-200",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-700",
    titleColor: "text-orange-950",
    accentBar: "bg-gradient-to-r from-orange-500 to-amber-500",
  },
  "consultancy": {
    bg: "from-fuchsia-50 to-purple-50",
    border: "border-fuchsia-200",
    iconBg: "bg-fuchsia-100",
    iconColor: "text-fuchsia-700",
    titleColor: "text-fuchsia-950",
    accentBar: "bg-gradient-to-r from-fuchsia-500 to-purple-500",
  }
};

const defaultTheme = {
  bg: "from-slate-50 to-slate-100",
  border: "border-slate-200",
  iconBg: "bg-slate-100",
  iconColor: "text-slate-700",
  titleColor: "text-slate-950",
  accentBar: "bg-slate-500",
};

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

  // Find base service item
  const baseService = servicesData.find(s => s.id === serviceId) || 
    (serviceId === "consultancy" ? {
      id: "consultancy",
      pillar: "PILLAR 08",
      title: "Consultancy",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3FY74r3yBFKUohyYGGiTenZ6C6zNrq2P3Oj8YKrVZmCslxYRHWD9CuX2BFy7cGMWqrU0sB2PSJF0llea0zvA3g1w4IwMsoHrWbxNGLlxfTB4Tlfg1D7C5lHmdorGg4ND4kPIfGIKuXD88kGhC6wSUBKgGlWTXPLQrP-F5Cw3scsknNB3UDsaVlg0QILuQn03POxlTkXdUXGhdUKXKVqQL_YZZ_yqLz-jlM6t3gaDqaKMB2Ka4qh9kSAUJUVBQ43pTHKXTBj39q8U1",
      imageAlt: "Consultancy meeting room with high-fidelity screens",
      iconName: "insights",
    } : null);

  const details = serviceDetails[serviceId || ""] || null;
  const theme = serviceThemes[serviceId || ""] || defaultTheme;

  if (!baseService || !details) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-24 text-center">
        <h2 className="text-3xl font-bold mb-4 text-primary">Service Not Found</h2>
        <p className="text-on-surface-variant mb-8">The requested service pillar does not exist or has been moved.</p>
        <Link to="/services" className="bg-primary text-white px-6 py-3 rounded-lg font-bold">
          View All Services
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pt-24">
      {/* Hero Banner Section */}
      <section className={`relative py-20 bg-gradient-to-br ${theme.bg} border-b ${theme.border}`}>
        <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10"
        >
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-8 hover:opacity-80 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Catalog
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <span className={`px-3 py-1 text-xs uppercase font-extrabold tracking-widest rounded-full border border-current ${theme.iconColor} ${theme.iconBg}`}>
              {baseService.pillar}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl text-left">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${theme.iconBg} border ${theme.border}`}>
                  <span className={`material-symbols-outlined text-4xl ${theme.iconColor}`}>
                    {baseService.iconName}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-headline-lg font-bold text-primary">
                  {baseService.title}
                </h1>
              </div>
              <p className={`text-lg font-semibold tracking-wide ${theme.iconColor} mb-4`}>
                {details.subtitle}
              </p>
              <p className="text-on-surface-variant text-body-lg leading-relaxed max-w-xl">
                {details.detailDescription}
              </p>
            </div>
            
            <div className="flex flex-col gap-3 min-w-[200px]">
              <Link to="/contact" state={{ service: baseService.title }}>
                <button className="w-full bg-primary text-white hover:bg-primary/95 px-8 py-4 font-bold text-xs uppercase tracking-widest rounded-lg cursor-pointer shadow-md">
                  Request Partnership
                </button>
              </Link>
              <Link to="/partner">
                <button className="w-full bg-white border border-outline-variant hover:bg-surface-container-low text-primary px-8 py-4 font-bold text-xs uppercase tracking-widest rounded-lg cursor-pointer">
                  Partner Portal
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
        >
          
          {/* Left Column: Visual Asset & Narrative */}
          <div className="lg:col-span-7 text-left">
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-xl border border-outline-variant/30 mb-8">
              <img 
                src={baseService.imageUrl} 
                alt={baseService.imageAlt} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <h2 className="text-2xl font-bold text-primary mb-6">Pillar Overview &amp; Deployment</h2>
            <p className="text-on-surface-variant text-body-lg leading-relaxed mb-8">
              {details.longText}
            </p>
            
            <div className="bg-surface-container-low border border-outline-variant/40 p-8 rounded-2xl">
              <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">verified_user</span> ISO &amp; HSE Compliance
              </h3>
              <p className="text-on-surface-variant leading-relaxed text-sm">
                Every service operation in our portfolio is executed under strict adherence to ISO 9001, ISO 14001, and ISO 45001 standards. We prioritize environment security and zero-incident workforce deployments at all operational hubs.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Statistics & Key Features */}
          <div className="lg:col-span-5 text-left flex flex-col gap-10">
            
            {/* Stat Box Panel */}
            <div className="bg-surface-container border border-outline-variant/40 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xs uppercase font-extrabold tracking-widest text-on-surface-variant/60 mb-6">
                Operational Metrics
              </h3>
              <div className="flex flex-col gap-6">
                {details.stats.map((stat, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-outline-variant/20 pb-4 last:border-0 last:pb-0">
                    <span className="text-on-surface-variant font-medium text-sm">{stat.label}</span>
                    <span className={`font-bold text-lg ${theme.iconColor}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Capabilities Bullet Points */}
            <div className="bg-white border border-outline-variant/40 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xs uppercase font-extrabold tracking-widest text-on-surface-variant/60 mb-6">
                Key Technical Capabilities
              </h3>
              <div className="flex flex-col gap-4">
                {details.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className={`material-symbols-outlined text-md mt-0.5 ${theme.iconColor}`}>
                      check_circle
                    </span>
                    <span className="text-primary font-semibold text-sm leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Direct Expert Contact Widget */}
            <div className={`p-8 rounded-2xl bg-gradient-to-br ${theme.bg} border ${theme.border} text-center flex flex-col items-center`}>
              <span className={`material-symbols-outlined text-4xl mb-4 ${theme.iconColor}`}>
                support_agent
              </span>
              <h3 className="font-bold text-primary mb-2">Speak to a Pillar Specialist</h3>
              <p className="text-xs text-on-surface-variant/80 mb-6 max-w-xs leading-relaxed">
                Connect directly with our engineering Leads to discuss scoping, delivery corridors, and pricing.
              </p>
              <Link to="/contact" className="w-full">
                <button className="w-full bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl cursor-pointer">
                  Initiate Discussion
                </button>
              </Link>
            </div>

          </div>

        </motion.div>
      </section>
    </div>
  );
}
