export const siteConfig = {
  name: "FixCraft",
  tagline: "Precision Tools for Every Repair",
  description:
    "Premium home repair accessories and DIY tools. Measuring, drilling, organizing, and repair kits built to last.",
  url: "https://fixcraft.com",
  company: {
    legalName: "FixCraft LLC",
    addressLine1: "1201 Orange Street",
    addressLine2: "Suite 600",
    city: "Wilmington",
    state: "DE",
    zip: "19801",
    country: "United States",
    email: "support@fixcraft.com",
    phone: "+1 (302) 555-0147",
  },
  shipping: {
    freeShippingThreshold: 50,
    processingDays: "1-2 business days",
    deliveryDays: "3-7 business days",
  },
  returns: {
    returnWindowDays: 7,
    restockingFee: "10%",
    refundDays: "5-10 business days",
  },
  warranty: {
    electronics: "1 year",
    nonElectronics: "90 days",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  policyLinks: [
    { label: "Shipping Policy", href: "/policies/shipping" },
    { label: "Returns Policy", href: "/policies/returns" },
    { label: "Refund Policy", href: "/policies/refund" },
    { label: "Privacy Policy", href: "/policies/privacy" },
    { label: "Terms of Service", href: "/policies/terms" },
    { label: "Warranty Policy", href: "/policies/warranty" },
    { label: "Cookie Policy", href: "/policies/cookie" },
    { label: "Prop 65 Warning", href: "/policies/prop65" },
    { label: "Accessibility Statement", href: "/policies/accessibility" },
  ],
  footerExtraLinks: [
    { label: "Do Not Sell My Info", href: "/policies/privacy#do-not-sell" },
    { label: "Prop 65 Warning", href: "/policies/prop65" },
    { label: "Cookie Policy", href: "/policies/cookie" },
    { label: "Accessibility Statement", href: "/policies/accessibility" },
  ],
};

export const productCategories = [
  {
    slug: "measuring-tools",
    name: "Measuring & Marking",
    shortName: "Measuring",
    description: "Precision tape measures, laser levels, marking crayons, and marking gauges for accurate repairs.",
    icon: "Ruler",
  },
  {
    slug: "drilling-aids",
    name: "Drilling & Positioning",
    shortName: "Drilling",
    description: "Drill bits, hole saws, punches, chisels, and bit holders for clean, accurate holes.",
    icon: "Drill",
  },
  {
    slug: "screw-organizers",
    name: "Tool Storage",
    shortName: "Storage",
    description: "Tool cases, rolling chests, backpacks, and organizers to keep every tool in its place.",
    icon: "Boxes",
  },
  {
    slug: "tool-belts",
    name: "Tool Belts & Pouches",
    shortName: "Tool Belts",
    description: "Leather nail pouches, roll-up tool bags, and belt clips for hands-free productivity.",
    icon: "Briefcase",
  },
  {
    slug: "magnetic-trays",
    name: "Magnetic Parts Trays",
    shortName: "Magnetic",
    description: "Magnetic rails, pop-up trays, and parts holders to prevent lost screws and small parts.",
    icon: "Magnet",
  },
  {
    slug: "repair-kits",
    name: "Home Repair Kits",
    shortName: "Repair Kits",
    description: "All-in-one tool sets, wrench sets, and DIY bundles for common household fixes.",
    icon: "Wrench",
  },
] as const;

export type CategorySlug = (typeof productCategories)[number]["slug"];
