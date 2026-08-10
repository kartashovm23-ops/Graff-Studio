const TAPE_TEXT = "STUDIO GRAFF · INK ZONE · DO NOT CROSS";

export function GraffitiTape() {
  return (
    <div className="graff-tape" aria-hidden="true">
      <div className="graff-tape__text">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index}>{TAPE_TEXT}</span>
        ))}
      </div>
    </div>
  );
}
