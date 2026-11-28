
type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="page-container page-intro-content">
        <div className="section-eyebrow">
          <span />
          {eyebrow}
        </div>

        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}
