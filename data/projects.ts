export interface Project {
  client: string;
  location: string;
  scope: string;
  industry: string;
}

export const projects: Project[] = [
  {
    client: "Croda Chemicals",
    location: "Dahej",
    scope: "FM/UL Fire systems, HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "JSW Ltd",
    location: "Nashik, Dolvi, Vasind",
    scope: "Utility pumps for Steel Industry",
    industry: "Steel",
  },
  {
    client: "Vinati Organics",
    location: "Ratnagiri",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "Pidilite",
    location: "Mahad",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "Laxmi Organics",
    location: "Mahad",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "BASF",
    location: "Mumbai",
    scope: "HVAC & Utility pumps",
    industry: "Chemical",
  },
  {
    client: "Cipla / Kilitch / Watson / Sun Pharma",
    location: "Mumbai, Goa",
    scope: "HVAC pumps for Pharma facilities",
    industry: "Pharma",
  },
  {
    client: "Jupiter Hospital / Fortis Hospital",
    location: "Mumbai",
    scope: "HVAC pumps for Hospitals",
    industry: "Healthcare",
  },
  {
    client: "Vivanta / Marriott",
    location: "Nashik, Goa",
    scope: "HVAC pumps for Hotels",
    industry: "Hospitality",
  },
];
