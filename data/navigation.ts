export interface NavItem {
  name: string;
  href: string;
  children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/" },
  { name: "Products", href: "/products/" },
  {
    name: "Partners",
    href: "/partners/",
    children: [
      { name: "Armstrong Fluid Technology", href: "/partners/#armstrong-fluid-technology" },
      { name: "Armstrong International", href: "/partners/#armstrong-international" },
      { name: "LEO", href: "/partners/#leo" },
      { name: "March Pumpen", href: "/partners/#march-pumpen" },
    ],
  },
  { name: "Industries", href: "/industries/" },
  { name: "Solutions & Services", href: "/solutions/" },
  { name: "Projects", href: "/projects/" },
  { name: "Contact Us", href: "/contact/" },
];

export const footerQuickLinks: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/" },
  { name: "Products", href: "/products/" },
  { name: "Partners", href: "/partners/" },
  { name: "Industries", href: "/industries/" },
  { name: "Solutions & Services", href: "/solutions/" },
  { name: "Projects", href: "/projects/" },
  { name: "Contact Us", href: "/contact/" },
];

export const footerLegalLinks: NavItem[] = [
  { name: "Privacy Policy", href: "/privacy-policy/" },
  { name: "Terms of Service", href: "/terms/" },
];
