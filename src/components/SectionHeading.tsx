export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const isCenter = align === "center";
  const isLight = tone === "light";
  return (
    <div className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <div className="eyebrow">
          <span className="gold-rule mr-3" />
          {eyebrow}
        </div>
      ) : null}
      <h2
        className={
          "mt-4 font-display text-4xl leading-[1.05] md:text-5xl lg:text-[3.5rem] " +
          (isLight ? "text-white" : "text-foreground")
        }
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={
            "mt-6 text-base leading-relaxed md:text-lg " +
            (isLight ? "text-white/70" : "text-muted-foreground")
          }
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
