import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { Artists } from "@/components/Artists";
import { Process } from "@/components/Process";
import { StudioInfo } from "@/components/StudioInfo";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <Artists />
      <Process />
      <StudioInfo />
      <FAQ />
    </>
  );
}
