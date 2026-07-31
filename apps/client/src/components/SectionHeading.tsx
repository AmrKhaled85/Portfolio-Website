type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "split",
}: SectionHeadingProps) {
  return (
    <div className={align === "split" ? "section-heading section-heading--split" : "section-heading"}>
      <div>
        <span className="section-kicker"><span>{index}</span>{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
