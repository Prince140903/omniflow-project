export interface ProductCategory {
  title: string;
  description: string;
  partner: string;
  partnerSlug: string;
  items: string[];
}

export const productCategories: ProductCategory[] = [
  {
    title: "Armstrong HVAC & Design Envelope Pumps",
    description:
      "Fire and HVAC applications with Design Envelope VFD technology. Maintenance-free, bearing-free pumps with sensorless control for immediate energy savings and reduced installation costs.",
    partner: "Armstrong Fluid Technology",
    partnerSlug: "armstrong-fluid-technology",
    items: [
      "Design Envelope Vertical Inline Pumps",
      "Packaged Pump Solutions (Skid Systems)",
      "Chiller Plant Optimizer (IPC System)",
    ],
  },
  {
    title: "Fire Pump Systems",
    description:
      "FM/UL approved fire pump skids in compact, fully-assembled packages. Factory pressure tested, pre-wired and verified for fast deployment. Certified to meet international fire safety standards.",
    partner: "Armstrong Fluid Technology",
    partnerSlug: "armstrong-fluid-technology",
    items: [
      "FM/UL Approved Fire Pump Skids",
      "Containerized Fire Systems",
      "Complete pump and motor assemblies",
    ],
  },
  {
    title: "Sealless Chemical Pumps",
    description:
      "March Pumpen German-engineered magnetic coupled pumps. Absolutely leak-free with no shaft seals required for safe handling of corrosive and hazardous fluids in chemical processing.",
    partner: "March Pumpen",
    partnerSlug: "march-pumpen",
    items: [
      "Magnetic Drive Chemical Pumps (Metallic & Non-metallic)",
      "Magnetic Coupled Gear Pumps",
      "VANE-MAG Rotary Sliding Vane Pumps",
    ],
  },
  {
    title: "Plumbing & Sewage Solutions",
    description:
      "Comprehensive plumbing solutions including submersible sewage pumps for residential and commercial applications. Handles solid particles, kitchen waste, and industrial waste efficiently.",
    partner: "LEO",
    partnerSlug: "leo",
    items: [
      "Submersible Sewage Pumps",
      "Cutter Pumps",
      "Stainless Steel Pumps",
      "Multistage Pumps",
    ],
  },
  {
    title: "Steam & Condensate Solutions",
    description:
      "Complete steam trap and condensate recovery systems for energy-efficient steam management. Reduces fuel consumption, boiler water make-up, and operating costs.",
    partner: "Armstrong International",
    partnerSlug: "armstrong-international",
    items: [
      "Steam Traps",
      "Condensate Recovery Systems",
      "Hot Water Solutions (ABH & ReadiTemp)",
      "Flow Measurement Solutions",
    ],
  },
  {
    title: "Water Filtration & Energy Solutions",
    description:
      "Automatic self-cleaning filters (screen & disc type) with more than 95% water savings. Membrane and micro filtration solutions for industrial energy solutions applications.",
    partner: "Omniflow",
    partnerSlug: "",
    items: [
      "Automatic Self-Cleaning Filters",
      "Membrane Filtration Systems",
      "STP Plants",
      "Water Recycling Solutions",
    ],
  },
];
