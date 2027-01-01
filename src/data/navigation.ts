export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Mark", href: "/about" },
  {
    label: "Books & Publications",
    href: "/books",
    children: [
      { label: "Walking Natural Pathways", href: "/books#walking-natural-pathways" },
      {
        label: "Creativity, Teaching, and Natural Inspiration",
        href: "/books#creativity-teaching-and-natural-inspiration",
      },
      { label: "Yucca Braids", href: "/books#yucca-braids" },
      { label: "Interstices", href: "/books#interstices" },
      { label: "The Jack Carment Tales", href: "/books#the-jack-carment-tales" },
      { label: "Stories and essays", href: "/books#stories-and-essays" },
    ],
  },
  { label: "Some Unique Sonnets", href: "/sonnets" },
  { label: "Lyrical", href: "/lyrical" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
