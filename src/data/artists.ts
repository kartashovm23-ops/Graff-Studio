import type { Artist } from "@/lib/types";

/** DEMO CONTENT — replace bios, specialties and portraits before launch. */
export const artists: Artist[] = [
  {
    id: "maya-stone",
    name: "Maya Stone",
    specialties: "Blackwork & botanical",
    bio: "Maya builds bold, high-contrast blackwork rooted in botanical reference and free-hand linework. She works closely with each client to turn a rough idea into a piece that reads clean at any size.",
    icon: "rose",
    gradient: ["#0A0A0A", "#135DFF"],
    image: "/images/artists/artist-01-maya-stone.png",
  },
  {
    id: "leon-cruz",
    name: "Leon Cruz",
    specialties: "Lettering & street style",
    bio: "Leon grew up around graffiti crews and brings that letterform confidence to skin — custom script, tags and bold street-style compositions with real character.",
    icon: "script",
    gradient: ["#171717", "#F6C515"],
    image: "/images/artists/artist-02-leon-cruz.png",
  },
  {
    id: "nova-reed",
    name: "Nova Reed",
    specialties: "Fine line & realism",
    bio: "Nova specialises in delicate fine-line work and detailed realism, from single-needle portraits to soft botanical studies that age gracefully.",
    icon: "eye",
    gradient: ["#171717", "#7B2CFF"],
    image: "/images/artists/artist-03-nova-reed.png",
  },
];
