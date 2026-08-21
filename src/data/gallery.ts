import type { GalleryItem } from "@/lib/types";

/**
 * DEMO CONTENT — replace with real studio photography before launch.
 * Photography is approved demo portfolio imagery. Replace it with verified
 * studio work before a real commercial launch.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Abstract Flow",
    style: "Blackwork",
    artist: "Maya Stone",
    icon: "snake",
    gradient: ["#0A0A0A", "#135DFF"],
    image: "/images/gallery/g01-blackwork-abstract-flow-v2.png",
    tall: true,
  },
  {
    id: "g2",
    title: "Botanical Study",
    style: "Fine Line",
    artist: "Nova Reed",
    icon: "rose",
    gradient: ["#171717", "#7B2CFF"],
    image: "/images/gallery/g02-fine-line-botanical-v2.png",
  },
  {
    id: "g3",
    title: "Koi & Chrysanthemum",
    style: "Color",
    artist: "Leon Cruz",
    icon: "flame",
    gradient: ["#F6C515", "#135DFF"],
    image: "/images/gallery/g03-color-koi-chrysanthemum-v2.png",
  },
  {
    id: "g4",
    title: "Marble Study",
    style: "Realism",
    artist: "Nova Reed",
    icon: "eye",
    gradient: ["#0A0A0A", "#949494"],
    image: "/images/gallery/g04-realism-marble-statue-v2.png",
    tall: true,
  },
  {
    id: "g5",
    title: "Stay True",
    style: "Lettering",
    artist: "Leon Cruz",
    icon: "script",
    gradient: ["#171717", "#F6C515"],
    image: "/images/gallery/g05-lettering-stay-true-v2.png",
  },
  {
    id: "g6",
    title: "Raven Study",
    style: "Realism",
    artist: "Maya Stone",
    icon: "tiger",
    gradient: ["#0A0A0A", "#7B2CFF"],
    image: "/images/gallery/g06-realism-raven-v2.png",
    tall: true,
  },
  {
    id: "g7",
    title: "Ornamental Black",
    style: "Blackwork",
    artist: "Maya Stone",
    icon: "rose",
    gradient: ["#171717", "#135DFF"],
    image: "/images/gallery/g07-blackwork-ornamental-v2.png",
    // Source photo is a 2:3 portrait crop but this card is 3:4 (not tall),
    // so a plain center crop trims close to the shoulder motif at the top.
    // Bias the crop upward to keep it in frame.
    focalPoint: "center 30%",
  },
  {
    id: "g8",
    title: "No Limits",
    style: "Lettering",
    artist: "Leon Cruz",
    icon: "script",
    gradient: ["#0A0A0A", "#F6C515"],
    image: "/images/gallery/g08-lettering-no-limits-v2.png",
  },
  {
    id: "g9",
    title: "Hummingbird",
    style: "Color",
    artist: "Maya Stone",
    icon: "snake",
    gradient: ["#7B2CFF", "#135DFF"],
    image: "/images/gallery/g09-color-hummingbird-v2.png",
    tall: true,
  },
  {
    id: "g10",
    title: "Lion Portrait",
    style: "Realism",
    artist: "Nova Reed",
    icon: "eye",
    gradient: ["#171717", "#949494"],
    image: "/images/gallery/g10-realism-lion-v2.png",
  },
  {
    id: "g11",
    title: "Architectural Line",
    style: "Fine Line",
    artist: "Nova Reed",
    icon: "flame",
    gradient: ["#0A0A0A", "#F6C515"],
    image: "/images/gallery/g11-fine-line-architecture-v2.png",
  },
  {
    id: "g12",
    title: "Tiger & Peonies",
    style: "Color",
    artist: "Leon Cruz",
    icon: "tiger",
    gradient: ["#135DFF", "#7B2CFF"],
    image: "/images/gallery/g12-color-tiger-peonies-v2.png",
    tall: true,
  },
];

export const galleryFilters = [
  "All",
  "Blackwork",
  "Fine Line",
  "Realism",
  "Lettering",
  "Color",
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];
