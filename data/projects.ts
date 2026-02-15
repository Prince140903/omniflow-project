export interface Project {
  client: string;
  logo: string;
  location: string;
  scope: string;
  industry: string;
}

export const projects: Project[] = [
  {
    client: "Croda Chemicals",
    logo: "/images/industries/Croda_logo.png",
    location: "Dahej",
    scope: "FM/UL Fire systems, HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "JSW Ltd",
    logo: "/images/industries/JSW_Group_logo.svg.png",
    location: "Nashik, Dolvi, Vasind",
    scope: "Utility pumps for Steel Industry",
    industry: "Steel",
  },
  {
    client: "Vinati Organics",
    logo: "/images/industries/vinati_organics_limited_logo.jfif",
    location: "Ratnagiri",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "Pidilite",
    logo: "/images/industries/Pidilite_logo.svg.png",
    location: "Mahad",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "Laxmi Organics",
    logo: "/images/industries/laxmi_organic_industires_ltd_cover.jfif",
    location: "Mahad",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "BASF",
    logo: "/images/industries/BASF-Logo_bw.svg.png",
    location: "Mumbai",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "Cipla / Sun Pharma",
    logo: "/images/industries/Cipla_logo.svg.png",
    location: "Mumbai, Goa",
    scope: "HVAC pumps for Pharma facilities",
    industry: "Pharma",
  },
  {
    client: "Jupiter Hospital / Fortis Hospital",
    logo: "/images/industries/jupiter_hosp_logo.png",
    location: "Mumbai",
    scope: "HVAC pumps for Hospitals",
    industry: "Healthcare",
  },
  {
    client: "Vivanta / Marriott",
    logo: "/images/industries/Vivanta_logo.jpg",
    location: "Nashik, Goa",
    scope: "HVAC pumps for Hotels",
    industry: "Hospitality",
  },
];

// Client logos for the key clients grid
export const clientLogos = [
  { name: "Croda Chemicals", logo: "/images/industries/Croda_logo.png" },
  { name: "JSW Ltd", logo: "/images/industries/JSW_Group_logo.svg.png" },
  { name: "Vinati Organics", logo: "/images/industries/vinati_organics_limited_logo.jfif" },
  { name: "Pidilite", logo: "/images/industries/Pidilite_logo.svg.png" },
  { name: "Laxmi Organics", logo: "/images/industries/laxmi_organic_industires_ltd_cover.jfif" },
  { name: "BASF", logo: "/images/industries/BASF-Logo_bw.svg.png" },
  { name: "Cipla", logo: "/images/industries/Cipla_logo.svg.png" },
  { name: "Sun Pharma", logo: "/images/industries/sunpharma_logo.png" },
  { name: "Jupiter Hospital", logo: "/images/industries/jupiter_hosp_logo.png" },
  { name: "Fortis Hospital", logo: "/images/industries/fortis-hospitals-logo-png_seeklogo-214982.png" },
  { name: "Vivanta", logo: "/images/industries/Vivanta_logo.jpg" },
  { name: "Marriott", logo: "/images/industries/Marriott_logo.png" },
];
