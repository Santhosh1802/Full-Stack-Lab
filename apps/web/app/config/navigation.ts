export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV_LINKS: NavItem[] = [
  {
    label: "Concepts",
    href: "/concepts",
    external: false,
  },
  { label: "Roadmap", href: "/roadmap", external: false },
  { label: "Playground", href: "/playground", external: false },
  { label: "About", href: "/about", external: false },
];
