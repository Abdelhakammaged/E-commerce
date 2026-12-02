export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/Pages", label: "Pages" },
  { href: "/products", label: "Products" },
  { href: "/Blog", label: "Blog" },
  { href: "/Shop", label: "Shop" },
  { href: "/Contact", label: "Contact" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
