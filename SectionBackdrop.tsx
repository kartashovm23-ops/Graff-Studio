import Image from "next/image";

interface SectionBackdropProps {
  variant?: "wall" | "artist";
  position?: string;
}

export function SectionBackdrop({
  variant = "wall",
  position = "center",
}: SectionBackdropProps) {
  const isArtist = variant === "artist";

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <Image
        src={
          isArtist
            ? "/images/studio-graff-artist-v1.webp"
            : "/images/studio-graff-wall-v1.webp"
        }
        alt=""
        fill
        sizes="100vw"
        loading={isArtist ? "eager" : "lazy"}
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div
        className={
          isArtist
            ? "absolute inset-0 bg-[linear-gradient(90deg,rgba(5,8,11,0.94)_0%,rgba(5,8,11,0.78)_42%,rgba(5,8,11,0.32)_72%,rgba(5,8,11,0.6)_100%),linear-gradient(180deg,rgba(5,8,11,0.58),rgba(5,8,11,0.25)_46%,rgba(5,8,11,0.82))]"
            : "absolute inset-0 bg-[linear-gradient(90deg,rgba(5,8,11,0.88),rgba(5,8,11,0.66)_48%,rgba(5,8,11,0.84)),linear-gradient(180deg,rgba(5,8,11,0.54),rgba(5,8,11,0.34)_45%,rgba(5,8,11,0.9))]"
        }
      />
      <div className="absolute inset-0 opacity-20 mix-blend-soft-light [background-image:repeating-linear-gradient(112deg,transparent_0_5px,rgba(255,255,255,0.035)_5px_6px)]" />
    </div>
  );
}
