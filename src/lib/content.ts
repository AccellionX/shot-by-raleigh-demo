export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Love Notes", href: "#love-notes" },
  { label: "Connect", href: "#connect" },
] as const;

export const gallery = [
  {
    src: "/images/gallery-01.jpg",
    alt: "Bride smiling among bridesmaids holding calla lilies",
    caption: "The ring flash",
    orient: "portrait" as const,
  },
  {
    src: "/images/gallery-02.jpg",
    alt: "Bride and groom kissing surrounded by wedding party",
    caption: "Surrounded",
    orient: "portrait" as const,
  },
  {
    src: "/images/gallery-03.jpg",
    alt: "Groom in tuxedo standing beside a horse in a Georgia field",
    caption: "Golden hour",
    orient: "landscape" as const,
  },
  {
    src: "/images/gallery-04.jpg",
    alt: "Bride and groom walking toward their reception from behind",
    caption: "Just us",
    orient: "portrait" as const,
  },
  {
    src: "/images/gallery-05.jpg",
    alt: "Evening reception under a lit sailcloth tent",
    caption: "Under the lights",
    orient: "landscape" as const,
  },
  {
    src: "/images/hero-couple.jpg",
    alt: "Couple sitting closely together on a green lawn",
    caption: "Soft afternoon",
    orient: "landscape" as const,
  },
];

export const quietMoments = [
  {
    title: "the hand squeeze",
    line: "during the vows — soft, certain, unseen by almost everyone.",
    image: "/images/gallery-04.jpg",
  },
  {
    title: "the laugh",
    line: "that catches the whole room off guard and becomes the photo you frame.",
    image: "/images/gallery-01.jpg",
  },
  {
    title: "the first look",
    line: "when he sees you — and the day suddenly feels real.",
    image: "/images/gallery-02.jpg",
  },
  {
    title: "the glow",
    line: "under string lights, when nobody is performing for the camera.",
    image: "/images/gallery-05.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "Raleigh is an absolute angel of a photographer. She made us feel so comfortable being in front of the camera for the first time together — and was even at our location early to scout the best spots.",
    name: "Ginger Thompson",
    detail: "Engagement session",
    image: "/images/hero-couple.jpg",
  },
  {
    quote:
      "She was amazing on our wedding day — great direction, everything on schedule, and photos that felt posed and candid in all the right ways. She matched the vibe we wanted perfectly.",
    name: "The Woods",
    detail: "2026 Wedding",
    image: "/images/gallery-02.jpg",
  },
  {
    quote:
      "She gave very good direction, but also had fun with it. Attentive to the details. The guys and the girls loved her. The pictures are top notch — I would 100% recommend Shot by Raleigh.",
    name: "The Gaddys",
    detail: "2026 Wedding",
    image: "/images/gallery-05.jpg",
  },
  {
    quote:
      "I was nervous it would feel awkward, but she made us so comfortable the whole time. I was so impressed by how creative she was — and I absolutely adored the photos.",
    name: "2026 Client",
    detail: "Portrait session",
    image: "/images/gallery-01.jpg",
  },
];

export const aboutCopy = {
  eyebrow: "Meet Raleigh",
  headline: "Hi there — I’m Raleigh,",
  subhead: "a Georgia girl photographing weddings & portraits with a soft, honest eye.",
  paragraphs: [
    "I fell in love with photography because of the people. The photos matter, of course — but what stays with me are the stories behind them. The laugh that catches everyone off guard. The squeeze of a hand during the vows. The look your dad gives you when he sees you in your dress for the first time.",
    "My goal is simple: I want you to feel comfortable enough to be yourself. I’ll guide you when you need it, and step back when you don’t — so you can focus on celebrating with the people you love most.",
    "When I’m not photographing weddings, you’ll probably find me trying a new recipe, picking up another random hobby, or planning my next run. If you’re looking for photos that feel natural, joyful, and true to you — I think we’ll get along just fine.",
  ],
};
