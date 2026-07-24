export interface ServiceItem {
  id: string;
  pillar: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  iconName: string;
  linkText: string;
  linkUrl: string;
  isPremium?: boolean;
  specs?: { label: string; value: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "hemm",
    pillar: "PILLAR 01",
    title: "HEMM",
    description: "Heavy Earth Moving Machinery operations and maintenance with global-standard reliability for mining and construction sectors.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh0fNBg5gxDsUTWVCeGhn4Km3ZR192cwW2FKfdDfSg6iOWwXbnv9znQTcgIAeOF06pBh9BnE5kpZ0n94fZ5gpIOQ0cWUAAiMYhaMtRBIWr63oqjrukmDGDZv-tCGXPjkrK1qDUpKgB5BEH-RksvHO-lKHzJ3wYVN5DJiaflDIs0IO0oeMR0Z8bsucerG-vuI9PQB7C_O2WGsPLsxsiIdGbTW7x7S0Kcwe1qESNscFobDIvF30Qv9sBAGwlYHcwYv29bY-kdymcbqtQ",
    imageAlt: "A professional high-angle shot of a massive yellow excavator operating in a large-scale open-pit mine during the golden hour.",
    iconName: "construction",
    linkText: "VIEW SPECIFICATIONS",
    linkUrl: "#/services"
  },
  {
    id: "spare-parts",
    pillar: "PILLAR 02",
    title: "Spare Parts",
    description: "Premium inventory management for heavy industries, ensuring minimal downtime through rapid logistics and OEM quality assurance.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3FY74r3yBFKUohyYGGiTenZ6C6zNrq2P3Oj8YKrVZmCslxYRHWD9CuX2BFy7cGMWqrU0sB2PSJF0llea0zvA3g1w4IwMsoHrWbxNGLlxfTB4Tlfg1D7C5lHmdorGg4ND4kPIfGIKuXD88kGhC6wSUBKgGlWTXPLQrP-F5Cw3scsknNB3UDsaVlg0QILuQn03POxlTkXdUXGhdUKXKVqQL_YZZ_yqLz-jlM6t3gaDqaKMB2Ka4qh9kSAUJUVBQ43pTHKXTBj39q8U1",
    imageAlt: "A meticulously organized industrial warehouse featuring rows of high-precision metallic gears and machinery components.",
    iconName: "settings",
    linkText: "EXPLORE CATALOG",
    linkUrl: "#/partner"
  },
  {
    id: "manpower",
    pillar: "PILLAR 03",
    title: "Manpower",
    description: "Strategic deployment of skilled technical professionals, managers, and specialized operators for large-scale industrial projects.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDT0W4A_PwizLpAout8gwL_CWXkA6jvxV5spc2Cj9tzQnIKcntH1Dm5l753ION7k8pJSP_HMqZVrWYbsjIh08UgVf7yKYws7w-DApqXwzeeoXfCGErd2PFoA0XiyNQj4VafhTlxW1Y3E5j-CpzYhbNypOoqFlxBlQZqZwW36RHwgN9mzuoSJMG-mldSUzld71XkyjmvGKACXM6xhDqj85Z7Wi_NVriDMD0of8-94B6H_A6sj64JPcLCGf2WdImxYO7KZdViRRed5UgQ",
    imageAlt: "A diverse team of industrial engineers in white hard hats and professional attire gathered around a large-format blueprint.",
    iconName: "groups",
    linkText: "WORKFORCE SOLUTIONS",
    linkUrl: "#/services"
  },
  {
    id: "trading",
    pillar: "PILLAR 04",
    title: "Trading",
    description: "Global procurement and trade facilitation for industrial commodities and specialized heavy equipment components.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLoybz67A_CxZaFXLTCicLJsWhoMw1PbxEx2m1s2bhksAvBKEdSN1MCHtxvXVqbUf51COd4No9qbCDZhyFJj2NTfkdj89zVFhIPZUQZ8JNifrIiMWKDk-Oh4RoFku3Aypg4tXCFjTKKJOU1WGEZUXrNd6qibKDPrL85aWXxPKzR2bARLGVj_UBGxh1YXD5hOUsE7wjxE0ivtwxyf-S5Ped4MlyxbER3TuypWgqC2O3l1E6dVOLJG8XqMICTsNC1jS-dfMUn9jsB9Wy",
    imageAlt: "A global shipping terminal at twilight, with massive cranes and neatly stacked shipping containers.",
    iconName: "handshake",
    linkText: "TRADE SERVICES",
    linkUrl: "#/partner"
  },
  {
    id: "civil-construction",
    pillar: "PILLAR 05",
    title: "Civil Construction",
    description: "End-to-end infrastructure development, from site grading to complex structural engineering for industrial hubs.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmnelqJIanNgkDh3AIIF6ZHkQWMbMgOvK2W-HMqZ152j7S3gLo53afCRU8xQZucvuZ5Y-la4EKj3BFp8kGAz0Ah-9bwACdm67Yg_7jAAMBUfdHZPe05jI72WduEdtyjzoigM1aycoQAzVkO2PulJ5ZnA_cz7Bec8KAhmNcq6BJvW7p5Ey4AAjt4YS0YchfM-TsrhanI6MdgcEvF8T6duLZjyxS_qynTUJtVrbckb2dCKj7QBNWS92ClWi20_ZhJaBMt6EFK_2t0GL6",
    imageAlt: "A clean, minimalist view of a modern industrial concrete structure under construction.",
    iconName: "architecture",
    linkText: "PROJECT PORTFOLIO",
    linkUrl: "#/partner"
  },
  {
    id: "renewable-energy",
    pillar: "PILLAR 06",
    title: "Renewable Energy",
    description: "Pioneering sustainable energy transitions through advanced wind, hydro, and hybrid renewable system integrations.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpXpKf4Zf8iXeBJyGbpD9gNHOEOEr_XQLKgyoZf-myaKEC39VyhaxT8vj-Rx7J8-NNhG4JYhXJ-4rckx_AQQ5Qz70uwNv1KL3KIfMqTxzMPlIvgppO2EZLXVYx0qZlnzMqnfPZgeM5wAdIdHpW9nYoGoYzTZd7w32U9NNohcJWVlxlgeXD0xOcx6X5_TaVRYfMg9Cp7pzMUfKlG3Ambof749D65QyoSPwpIVo25fRyHoPhvYfPR-80kpFmoug5VthLeeO0rJlxfaoT",
    imageAlt: "A row of majestic wind turbines standing on a verdant hillside.",
    iconName: "energy_savings_leaf",
    linkText: "GREEN INITIATIVES",
    linkUrl: "#/services"
  },
  {
    id: "solar-epc",
    pillar: "PREMIUM PILLAR 07",
    title: "Solar EPC Excellence",
    description: "Specializing in Utility-scale Solar PV projects. From feasibility studies and engineering design to procurement and commissioning, we provide turnkey solutions for the global energy transition.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSJ5c68lZ18j_z70zKAi3Nlm5ywfKIrKeegDj8JBiDkAV6I-iPQisIvqh34jroZ7R0FbUWq9q9KEW_EpasDFcfiX9w_4_Blsj2wekzS-MxgR8j6xaQ8NszBKVZ4QN1sl2CusEODXJ3d9nUXkkQQ5ao4evXkHlVqxDRqS1H3a44WWzvJZtzkxjwH8Ek4Q8sb51u5IARt5ISrbBljJDk1wmgUZBwWMKL83yvu9rxlvERb4l0yj2u4iTtLshiZalDIVkh0_TqPC8XHEDo",
    imageAlt: "An expansive aerial view of a state-of-the-art solar farm covering a desert landscape.",
    iconName: "solar_power",
    linkText: "Download Roadmap",
    linkUrl: "#/services",
    isPremium: true,
    specs: [
      { label: "CAPACITY", value: "500MW+" },
      { label: "EFFICIENCY", value: "98.5%" }
    ]
  }
];

export const techSpecsData = [
  { category: "HEMM Operations", domain: "Open-cast Mining", standard: "ISO 9001:2015", region: "Pan-India" },
  { category: "Solar Utility EPC", domain: "Renewable Energy", standard: "IEC 61215", region: "Global" },
  { category: "Strategic Manpower", domain: "Resource Planning", standard: "SA 8000", region: "MENA Region" },
  { category: "Component Logistics", domain: "Supply Chain", standard: "ISO 28000:2007", region: "India / Australia / Indonesia" },
  { category: "Civil Works", domain: "Infrastructure", standard: "ISO 45001", region: "Pan-India" }
];
