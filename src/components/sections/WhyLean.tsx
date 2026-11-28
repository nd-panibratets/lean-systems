
import { SecondaryButton } from "../ui/Buttons"
import { useLanguage } from "../../i18n"


export function WhyLean() {
  const { copy } = useLanguage()

  const {
    eyebrow,
    titleOne,
    titleTwo,
    description,
    button,
    advantages,
  } = copy.whyLean

  return (
    <section className="why-section">
      <div className="page-container why-container">
        <div className="why-layout">

          {/* Left content */}
          <div className="why-content">
            <div className="why-eyebrow">
              <span className="why-eyebrow-line" />
              <span className="why-eyebrow-text">
                {eyebrow}
              </span>
            </div>

            <h2 className="why-title">
              {titleOne}
              <br />
              {titleTwo}
            </h2>

            <p className="why-description">
              {description}
            </p>


            <SecondaryButton to="/kontakt">
              {button}
            </SecondaryButton>

          </div>

          {/* Advantages */}
          <div className="advantages-grid">
            {advantages.map((advantage) => (
              <article
                className="advantage-card"
                key={advantage.num}
              >
                <span className="advantage-number">
                  {advantage.num}
                </span>

                <h3 className="advantage-title">
                  {advantage.title}
                </h3>

                <p className="advantage-description">
                  {advantage.desc}
                </p>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
