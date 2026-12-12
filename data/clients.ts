export type Client = {
  name: string;
  tag?: string;
  href?: string;
  label: string;
  initial: string;
};

export const clients: Client[] = [
  {
    name: "IvyTax",
    tag: "Tax Technology",
    href: "https://ivytax.in",
    label: "IvyTax, Tax Technology",
    initial: "I",
  },
  {
    name: "ASHT",
    tag: "Manufacturing",
    href: "https://asht.co.in",
    label: "ASHT, Manufacturing",
    initial: "A",
  },
  {
    name: "Achutha AI",
    tag: "AI Solutions",
    href: "https://achutha.com",
    label: "Achutha AI, AI Solutions",
    initial: "AI",
  },
  {
    name: "Ains",
    tag: "IT Solutions",
    href: "https://www.ainsit.in/",
    label: "Ains, IT Solutions",
    initial: "A",
  },
  { name: "Talencia Global", label: "Talencia Global", initial: "T" },
  { name: "Guvi", label: "Guvi", initial: "G" },
  { name: "Phoenix", label: "Phoenix", initial: "P" },
  { name: "Credo", label: "Credo", initial: "C" },
  { name: "Flyers Money Exchange", label: "Flyers Money Exchange", initial: "F" },
];
