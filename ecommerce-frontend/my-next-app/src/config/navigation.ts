export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Pages" },
  { href: "/products", label: "Products" },
  { href: "/products", label: "Blog" },
  { href: "/products", label: "Shop" },
  { href: "/products", label: "Contact" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
