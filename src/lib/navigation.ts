export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/selected-works", label: "Works" },
  { href: "/production", label: "Production" },
  { href: "/music-education", label: "Education" },
  { href: "/sound-design", label: "Sound Design" },
  { href: "/shop", label: "Shop" },
];
