export interface Industry {
  name: string;
  image: string;
  description: string;
  applications: string[];
}

export const industries: Industry[] = [
  {
    name: "Pharma & Life Sciences",
    image: "/images/industries/ind_1.jpg",
    description:
      "Providing reliable, hygienic, and energy-efficient pump solutions for pharmaceutical manufacturing, biotech research, and life sciences facilities. Our pumps handle critical fluid transfer, HVAC systems, and process cooling with precision.",
    applications: [
      "HVAC pumps for cleanrooms",
      "Process fluid transfer",
      "Energy solutions systems",
      "Utility pumps for manufacturing",
    ],
  },
  {
    name: "Chemical & Fertilizer",
    image: "/images/industries/ind_2.jpg",
    description:
      "Supplying leak-free magnetic drive chemical pumps and corrosion-resistant systems for safe handling of hazardous and corrosive fluids in chemical and fertilizer plants.",
    applications: [
      "Sealless chemical pumps",
      "Magnetic drive pumps for acids & solvents",
      "Corrosion-resistant fluid transfer",
      "Process cooling systems",
    ],
  },
  {
    name: "Steel, Power & Petrochemical",
    image: "/images/industries/ind_3.jpg",
    description:
      "Delivering robust utility pumps, fire safety systems, and HVAC solutions designed for the demanding environments of steel manufacturing, power generation, and petrochemical processing.",
    applications: [
      "Utility pumps for steel plants",
      "FM/UL fire pump systems",
      "Cooling water circulation",
      "High-temperature fluid handling",
    ],
  },
  {
    name: "Semi-conductor",
    image: "/images/industries/ind_4.jpg",
    description:
      "Offering ultra-clean, contamination-free pump solutions essential for semiconductor fabrication processes requiring precision fluid management and controlled environments.",
    applications: [
      "Ultra-pure water systems",
      "Chemical delivery pumps",
      "HVAC for cleanroom environments",
      "Process cooling solutions",
    ],
  },
  {
    name: "Solar",
    image: "/images/industries/ind_5.jpg",
    description:
      "Providing efficient pump systems for solar energy installations, including heat transfer fluid circulation, water management, and cooling systems for solar thermal and photovoltaic applications.",
    applications: [
      "Heat transfer fluid circulation",
      "Water management systems",
      "Cooling systems for solar plants",
      "Utility pump solutions",
    ],
  },
  {
    name: "Commercial & Hospitality",
    image: "/images/industries/ind_6.jpg",
    description:
      "Supplying energy-efficient HVAC pumps, plumbing solutions, and energy solutions for hotels, hospitals, commercial buildings, and hospitality facilities across Mumbai and beyond.",
    applications: [
      "HVAC chilled & hot water pumps",
      "Plumbing & sewage systems",
      "Fire safety pump systems",
      "Water filtration & treatment",
    ],
  },
];
