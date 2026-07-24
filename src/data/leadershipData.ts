export interface Leader {
  name: string;
  role: string;
  phone: string;
  email: string;
  location: string;
  imageUrl?: string;
  bioTitle: string;
  bioParagraphs: string[];
  philosophy: string;
  focusAreas: string[];
}

export const leadershipData: Leader[] = [
  {
    name: "Vibha Pandey",
    role: "Director",
    phone: "+91 73678 87552",
    email: "aureliananantanexus@gmail.com",
    location: "CASA FLOREA, PALAVA DOWNTOWN, Mumbai - 421204",
    imageUrl: "./vibha_pandey.jpg",
    bioTitle: "Executive Leadership & Corporate Governance",
    bioParagraphs: [
      "Vibha Pandey serves as Director of Aurelian Ananta Nexus Private Limited, overseeing corporate governance, compliance, and organizational health across all industrial divisions.",
      "She plays a key role in aligning the company's multi-sector industrial initiatives with global safety standards and regulatory frameworks, ensuring operational integrity at every scale."
    ],
    philosophy: "Radical integrity and robust compliance are the pillars of sustainable industrial progress.",
    focusAreas: [
      "Corporate Governance",
      "Regulatory Compliance",
      "Operational Excellence"
    ]
  },
  {
    name: "Rohit Krishna",
    role: "Director",
    phone: "+91 73678 87552",
    email: "aureliananantanexus@gmail.com",
    location: "CASA FLOREA, PALAVA DOWNTOWN, Mumbai - 421204",
    bioTitle: "Strategic Integration & Development",
    bioParagraphs: [
      "Rohit Krishna serves as Director of Aurelian Ananta Nexus Private Limited, leading commercial development and technology integration initiatives.",
      "He focuses on expanding key partnerships across solar, logistics, and heavy industrial service pillars, driving innovation and sustainable growth for our clients."
    ],
    philosophy: "Innovation thrives at the intersection of emerging technologies and unwavering client trust.",
    focusAreas: [
      "Strategic Development",
      "Business Integration",
      "Renewable Energy Scaling",
      "Serving Heavy Industries and Machinery"
    ]
  }
];

export const creedData = [
  {
    title: "Uncompromising Integrity",
    description: "Our leadership operates with radical transparency. We believe that professional honor is the most valuable asset in the industrial world."
  },
  {
    title: "Technical Foresight",
    description: "We don't just react to market shifts; we anticipate them. Our executives leverage deep technical knowledge to navigate future-ready solutions."
  },
  {
    title: "Empowerment & Ethics",
    description: "Leadership is about fostering the next generation of engineers. We prioritize human safety, manpower welfare, and ethical construction practices above all."
  }
];
