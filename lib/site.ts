// Brand and entity facts used across the site and in schema markup.
export const site = {
  name: "Victaman",
  legalName: "Victaman Services Pvt. Ltd.",
  cin: "U93090KA2018PTC119862",
  url: "https://www.victaman.com",
  email: "info@victaman.com",
  locality: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  social: {
    linkedin: "https://www.linkedin.com/company/victaman",
    instagram: "https://www.instagram.com/victamanservices",
    facebook: "https://www.facebook.com/VictaMan",
    youtube: "https://www.youtube.com/@victamanservicespvt.ltd.7437",
  },
  copyrightYear: 2026,
  ctas: {
    buyer: { label: "Request Data Collection", href: "/request-data#form" },
    partner: { label: "Become a Collection Partner", href: "/collection-partners#form" },
  },
} as const;

export const nav = [
  { label: "What we collect", href: "/data-collection" },
  { label: "Industries", href: "/industries" },
  { label: "How it works", href: "/data-operations" },
];
