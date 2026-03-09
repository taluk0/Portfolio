function TechChip({ name }: { name: string }) {
  return (
    <div className="px-4 py-2 rounded-md border border-black/15 bg-white/5 text-sm text-[#4A4A4A] whitespace-nowrap">
      {name}
    </div>
  );
}

function TechRow({
  techs,
  direction,
}: {
  techs: string[];
  direction: "left" | "right";
}) {
  // Duplicate list for infinite scroll
  const looped = [...techs, ...techs, ...techs, ...techs];

  return (
    <div className="tech-scroll group">
      <div
        className={[
          "tech-track gap-3 py-2 group-hover:[animation-play-state:paused]",
          direction === "left" ? "animate-scroll-left" : "animate-scroll-right",
        ].join(" ")}
      >
        {looped.map((tech, idx) => (
          <TechChip key={`${tech}-${idx}`} name={tech} />
        ))}
      </div>
    </div>
  );
}

export function TechScroller({ techs }: { techs: string[] }) {
  const row1 = techs;
  const row2 = techs;

  return (
    <div className="space-y-4">
      <TechRow techs={row1} direction="left" />
      <TechRow techs={row2} direction="right" />
    </div>
  );
}
