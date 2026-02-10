export interface Product {
  slug: string;
  name: string;
  description: string;
  image: string;
  features?: string[];
}

export interface Partner {
  id: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  products: Product[];
}

export const partners: Partner[] = [
  {
    id: "armstrong-fluid-technology",
    name: "Armstrong Fluid Technology",
    tagline: "Intelligent Fluid Flow Solutions",
    logo: "/images/partners/Armstrong_logo.webp",
    description:
      "Armstrong Fluid Technology provides innovative, energy-efficient pumping solutions for HVAC, fire safety, and industrial applications. Their Design Envelope technology with sensorless control delivers significant energy savings and reduced maintenance costs.",
    products: [
      {
        slug: "design-envelope-vertical-inline-pumps",
        name: "Design Envelope Vertical Inline Pumps",
        image: "/images/products/Fluid_1.jpg",
        description:
          "Foundation free pumps with IP55 VFD variable speed controller featuring sensorless patented technology. No feedback sensor or wiring required, with flow and head display for real-time monitoring.",
        features: [
          "Sensorless patented technology - no feedback sensor or wiring required",
          "External mechanical seal - no motor removal for seal change",
          "Bearing-free pumps with IE3/IE4/IE5 motors",
          "One-touch auto-flow balancing with touch-screen display",
          "Permanent magnet motors available",
          "IP55 VFD integrated variable speed controller",
          "Flow and head display for real-time monitoring",
        ],
      },
      {
        slug: "packaged-pump-solutions",
        name: "Packaged Pump Solutions (Skid Systems)",
        image: "/images/products/Fluid_2.jpg",
        description:
          "Prefabricated all-variable pump stations for HVAC chilled water and hot water applications. Designed for new-build or retrofit projects with modular construction offering design flexibility.",
        features: [
          "Prefabricated all-variable pump stations",
          "Suitable for new-build or retrofit projects",
          "Modular construction with design flexibility",
          "Fast and easy installation",
          "Energy and space savings",
          "Chilled water and hot water applications",
        ],
      },
      {
        slug: "fire-pump-skids",
        name: "Fire Pump Skids",
        image: "/images/products/Fluid_3.jpg",
        description:
          "FM/UL approved fire pump systems in a compact, fully-assembled package. Pump and motor mounted on steel base with factory pressure testing, pre-wired and verified for immediate deployment.",
        features: [
          "FM/UL approved",
          "Compact fully-assembled package",
          "Pump and motor on steel base",
          "Factory pressure tested",
          "Pre-wired and verified",
          "Meets international fire safety standards",
        ],
      },
      {
        slug: "plate-heat-exchangers",
        name: "Plate Heat Exchangers (PHE)",
        image: "/images/products/Fluid_4.jpg",
        description:
          "Energy transfer stations for efficient heat exchange in HVAC and process applications. Complete pump packages with piping, valve stations, and accessories in a plug-and-play configuration for rapid deployment.",
        features: [
          "High-efficiency energy transfer",
          "Compact design with minimal footprint",
          "HVAC and process applications",
          "Complete with piping and valve stations",
          "Plug and play configuration",
          "Reduced on-site installation time",
        ],
      },
      {
        slug: "chiller-plant-optimizer",
        name: "Chiller Plant Optimizer (IPC System)",
        image: "/images/products/Fluid_5.jpg",
        description:
          "Intelligent plant control system that optimizes entire chiller plant operations for maximum energy efficiency and immediate return on investment. The IPC system integrates with Design Envelope pumps for comprehensive plant management.",
        features: [
          "Intelligent plant control",
          "Optimum energy savings",
          "Immediate ROI",
          "Sensorless technology integration",
          "Comprehensive plant management",
          "Real-time monitoring and optimization",
        ],
      },
      {
        slug: "suction-guides",
        name: "Suction Guides",
        image: "/images/products/Fluid_6.jpg",
        description:
          "Engineered suction guide assemblies designed to optimize flow into pump impellers. Reduces turbulence and improves pump efficiency by conditioning the flow before it enters the pump, extending pump life and reducing energy consumption.",
        features: [
          "Optimized flow conditioning",
          "Reduced turbulence at pump inlet",
          "Improved pump efficiency",
          "Extended pump life",
          "Reduced energy consumption",
        ],
      },
      {
        slug: "triple-duty-valves",
        name: "Triple Duty Flo-Trex Valves",
        image: "/images/products/Fluid_7.jpg",
        description:
          "Multi-function valves combining shut-off, balancing, and check valve functions in a single compact unit. Reduces installation complexity and cost while providing reliable flow control in HVAC piping systems.",
        features: [
          "Three functions in one valve",
          "Shut-off, balancing, and check valve combined",
          "Compact single-unit design",
          "Reduced installation complexity",
          "Reliable flow control",
          "HVAC piping system applications",
        ],
      },
    ],
  },
  {
    id: "armstrong-international",
    name: "Armstrong International",
    tagline: "Steam & Condensate Management Excellence",
    logo: "/images/partners/International_logo.webp",
    description:
      "Armstrong International provides intelligent solutions for steam, air, and hot water systems. Their products deliver energy efficiency, corrosion resistance, and precise temperature control across industrial and commercial applications.",
    products: [
      {
        slug: "steam-traps",
        name: "Steam Traps",
        image: "/images/products/Int_1.png",
        description:
          "Comprehensive range of steam traps designed for energy efficiency and corrosion resistance, with effective air and CO2 venting. Available in multiple configurations to suit different steam system requirements and operating conditions.",
        features: [
          "Comprehensive range for all applications",
          "Energy-efficient operation",
          "Corrosion-resistant construction",
          "Effective air and CO2 venting",
          "Multiple configurations available",
          "Long service life with minimal maintenance",
        ],
      },
      {
        slug: "condensate-recovery-systems",
        name: "Condensate Recovery Systems",
        image: "/images/products/Int_2.jpg",
        description:
          "Intelligent condensate recovery systems that reduce fuel consumption, boiler water make-up, and sewage treatment costs. Recover valuable heat energy from condensate to significantly improve overall plant efficiency.",
        features: [
          "Reduced fuel consumption",
          "Lower boiler water make-up costs",
          "Reduced sewage treatment costs",
          "Heat energy recovery from condensate",
          "Improved overall plant efficiency",
          "Automated operation",
        ],
      },
      {
        slug: "abh-gas-fired-water-heaters",
        name: "ABH Gas-Fired Water Heaters",
        image: "/images/products/Int_3.png",
        description:
          "Complete condensing hot water system providing high-efficiency hot water generation. Gas-fired design with precision temperature control and scale removal technology for consistent hot water supply.",
        features: [
          "Complete condensing hot water system",
          "High-efficiency gas-fired design",
          "Precision temperature control",
          "Scale removal technology",
          "Consistent hot water supply",
          "Energy-efficient operation",
        ],
      },
      {
        slug: "readitemp-water-heaters",
        name: "ReadiTemp Water Heaters",
        image: "/images/products/Int_4.jpg",
        description:
          "Skid-mounted, instantaneous water heaters with digital temperature control. Compact design delivers on-demand hot water without storage tanks, reducing energy waste and space requirements.",
        features: [
          "Skid-mounted instantaneous design",
          "Digital temperature control",
          "No storage tanks required",
          "On-demand hot water delivery",
          "Reduced energy waste",
          "Compact space-saving design",
        ],
      },
      {
        slug: "heat-pumps",
        name: "Heat Pumps",
        image: "/images/products/Int_5.png",
        description:
          "Heat pump solutions for thermal efficiency, de-steaming, and decarbonization. Reclaim wasted heat to lower operating costs with reduced maintenance requirements and increased safety.",
        features: [
          "Thermal efficiency optimization",
          "Wasted heat reclamation",
          "Lower operating costs",
          "Reduced carbon emissions",
          "Heating and cooling capabilities",
          "Less maintenance, increased safety",
        ],
      },
      {
        slug: "veris-accelabar-flow-meter",
        name: "VERIS Accelabar Flow Meter",
        image: "/images/products/Int_6.jpg",
        description:
          "Advanced flow measurement solution requiring no straight-pipe installation. Suitable for distribution, process, pure, saturated, utility, and super-heated steam applications with high accuracy.",
        features: [
          "No straight-pipe installation required",
          "Multiple steam application types supported",
          "High-accuracy measurement",
          "Compact installation footprint",
          "Low maintenance requirements",
        ],
      },
      {
        slug: "armstrong-vortex-meter",
        name: "Armstrong Vortex Meter",
        image: "/images/products/Int_7.jpg",
        description:
          "Precision vortex flow meter supporting HART, Modbus, BacNet, and analog outputs for seamless integration with existing building management and process control systems.",
        features: [
          "HART, Modbus, BacNet communication protocols",
          "Analog output options",
          "Seamless BMS integration",
          "High precision measurement",
          "Multiple steam types supported",
          "Robust industrial design",
        ],
      },
    ],
  },
  {
    id: "leo",
    name: "LEO",
    tagline: "Reliable Pumping Solutions",
    logo: "/images/partners/Leo_logo.jpg",
    description:
      "LEO provides dependable and cost-effective pumping solutions for plumbing, sewage, and industrial applications. Their range covers submersible sewage pumps, multistage pumps, and stainless steel variants for diverse fluid handling needs.",
    products: [
      {
        slug: "submersible-sewage-pumps",
        name: "Submersible Sewage Pumps",
        image: "/images/products/Leo_1.png",
        description:
          "Industrial-grade submersible sewage pumps with semi-open impellers designed to handle solid particles, kitchen waste, and industrial waste. Available in cutter pump variants for tough applications.",
        features: [
          "Semi-open impeller design",
          "Handles solid particles and kitchen waste",
          "Industrial waste capable",
          "Cutter pump variants available",
          "Residential and commercial applications",
        ],
      },
      {
        slug: "stainless-steel-pumps",
        name: "Stainless Steel Pumps",
        image: "/images/products/Leo_2.png",
        description:
          "Corrosion-resistant stainless steel pumps suitable for applications requiring hygienic fluid handling and chemical compatibility. Ideal for food processing, pharmaceutical, and chemical industries.",
        features: [
          "Corrosion-resistant construction",
          "Hygienic fluid handling",
          "Chemical compatibility",
          "Food and pharma grade options",
          "Long service life",
        ],
      },
      {
        slug: "multistage-pumps",
        name: "Multistage Pumps",
        image: "/images/products/Leo_3.png",
        description:
          "High-performance multistage pumps for industrial applications requiring higher pressures and consistent flow rates across various operating conditions.",
        features: [
          "High-pressure capability",
          "Consistent flow rates",
          "Industrial-grade performance",
          "Multiple stage configurations",
          "Energy-efficient operation",
        ],
      },
    ],
  },
  {
    id: "march-pumpen",
    name: "March Pumpen",
    tagline: "German-Engineered Sealless Chemical Pumps",
    logo: "/images/partners/March_logo.png",
    description:
      "March Pumpen manufactures German-engineered magnetic drive chemical pumps that are absolutely leak-free with no shaft seals required. Available in metallic and non-metallic variants for safe handling of corrosive and hazardous fluids.",
    products: [
      {
        slug: "magnetic-drive-metallic-pumps",
        name: "Magnetic Drive Chemical Pumps (Metallic)",
        image: "/images/products/March_1.jpg",
        description:
          "Absolutely leak-free metallic magnetic drive pumps with no shaft seals required. Available in stainless steel (1.4401), Hastelloy C 276, and Titanium with double slide bearing suspension and integrated by-pass lubrication.",
        features: [
          "Absolutely leak-free - no shaft seals required",
          "Stainless steel (1.4401) construction",
          "Hastelloy C 276 option for extreme corrosion resistance",
          "Titanium option available",
          "Double slide bearing suspension",
          "Integrated by-pass lubrication",
          "Dual-back pull-out design for easy maintenance",
        ],
      },
      {
        slug: "magnetic-drive-non-metallic-pumps",
        name: "Magnetic Drive Chemical Pumps (Non-Metallic)",
        image: "/images/products/March_2.jpg",
        description:
          "Non-metallic magnetic drive pumps for handling highly corrosive chemicals. Constructed from PP and PVDF materials, providing excellent chemical resistance while maintaining absolutely leak-free operation.",
        features: [
          "Absolutely leak-free - no shaft seals required",
          "PP (Polypropylene) construction",
          "PVDF option for enhanced chemical resistance",
          "Handles highly corrosive chemicals safely",
          "Double slide bearing suspension",
          "Integrated by-pass lubrication",
          "Light-weight non-metallic design",
        ],
      },
      {
        slug: "magnetic-coupled-gear-pumps",
        name: "Magnetic Coupled Non-Metallic Gear Pumps",
        image: "/images/products/March_3.jpg",
        description:
          "Chemical-resistant external gear type pumps with magnetic coupling. Available in PP, PE, PVC, PVDF, and PEEK materials for handling aggressive chemicals without leakage.",
        features: [
          "Chemical-resistant construction",
          "External gear type",
          "Magnetically coupled - no seals",
          "Materials: PP, PE, PVC, PVDF, PEEK",
          "Handles aggressive chemicals safely",
          "Precise dosing capability",
        ],
      },
      {
        slug: "vane-mag-pump",
        name: "VANE-MAG Rotary Sliding Vane Pump",
        image: "/images/products/March_4.jpg",
        description:
          "Positive displacement magnetic coupled rotary sliding vane pumps for low volumetric flows with middle to high discharge pressures. Delivers approximately pulsation-free flow for sensitive applications.",
        features: [
          "Positive displacement design",
          "Magnetic coupled - leak-free",
          "Low volumetric flows capability",
          "Middle to high discharge pressures",
          "Approximately pulsation-free operation",
          "Ideal for sensitive chemical applications",
        ],
      },
    ],
  },
];

// Helper: get all products flattened with partner info
export interface ProductWithPartner extends Product {
  partnerId: string;
  partnerName: string;
  partnerLogo: string;
}

export function getAllProducts(): ProductWithPartner[] {
  return partners.flatMap((partner) =>
    partner.products.map((product) => ({
      ...product,
      partnerId: partner.id,
      partnerName: partner.name,
      partnerLogo: partner.logo,
    }))
  );
}

export function getProductBySlug(slug: string): ProductWithPartner | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function getRelatedProducts(
  slug: string,
  partnerId: string
): ProductWithPartner[] {
  return getAllProducts().filter(
    (p) => p.partnerId === partnerId && p.slug !== slug
  );
}
