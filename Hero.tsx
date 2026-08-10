import Image from "next/image";
import { GraffitiTape } from "@/components/GraffitiTape";
import { HeroBookButton } from "@/components/HeroBookButton";

function StudioLogo() {
  return (
    <div className="studio-graff-logo" aria-label="Studio Graff — custom tattoo">
      <span className="studio-graff-logo__studio">Studio</span>
      <span className="studio-graff-logo__word">
        <span aria-hidden="true" className="studio-graff-logo__stroke" />
        Graff
      </span>
      <span className="studio-graff-logo__tagline">Custom tattoo</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="Studio Graff introduction" className="graff-hero">
      <div className="graff-hero__media" aria-hidden="true">
        <Image
          src="/images/studio-graff-scene.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="graff-hero__image"
        />
        <div className="graff-hero__shade" />
        <div className="graff-hero__grain" />
      </div>

      <div className="graff-hero__content">
        <StudioLogo />

        <h1 className="graff-hero__title">Leave your mark.</h1>

        <HeroBookButton />
      </div>

      <aside className="graff-hero__side" aria-hidden="true">
        <span>Custom · Flash · Walk-ins</span>
        <span>Næstved / Denmark</span>
        <span>18+ · ID required</span>
      </aside>

      <div className="graff-hero__tape">
        <GraffitiTape />
      </div>
    </section>
  );
}
