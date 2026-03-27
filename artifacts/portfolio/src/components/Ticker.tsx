const SKILLS = [
  "Graphic Designer",
  "Motion Designer",
  "Drone Pilot",
  "Video Editor",
  "Vibe Coder",
];

export function Ticker() {
  const items = [...SKILLS, ...SKILLS, ...SKILLS, ...SKILLS];

  return (
    <div className="w-full overflow-hidden bg-[#0D0D0D] border-y border-white/10 py-4 select-none">
      <div className="ticker-track flex items-center whitespace-nowrap">
        {items.map((skill, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
              className="text-sm md:text-base uppercase tracking-widest font-semibold text-white px-6"
            >
              {skill}
            </span>
            <img
              src={`${import.meta.env.BASE_URL}images/star-sep.png`}
              alt="★"
              className="w-4 h-4 shrink-0"
              draggable={false}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
