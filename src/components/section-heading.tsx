type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ index, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-index"><span>{index}</span><span>{eyebrow}</span></p>
      <div className="section-heading-main">
        <h2>{title}</h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
    </div>
  );
}
