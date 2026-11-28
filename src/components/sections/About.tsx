
import { useLanguage } from "../../i18n"
import { PrimaryButton } from "../ui/Buttons"

export function About() {
  const { copy } = useLanguage()

  return (
    <section className="about-section">
      <div className="page-container about-layout">

        {/* Image */}
        <div className="about-visual">
          <div className="about-image-wrapper">
            <img
              className="about-image"
              src="https://images.unsplash.com/photo-1738162837340-da3e7a323a09?w=700&h=560&fit=crop&auto=format"
              alt="Engineer working on industrial machinery"
            />
          </div>

          <div className="about-visual-accent" />
          <div className="about-visual-line" />
        </div>

        {/* Text */}
        <div className="about-content">
          <div className="about-eyebrow">
            <span className="about-eyebrow-line" />
            <span className="about-eyebrow-text">
              {copy.about.eyebrow}
            </span>
          </div>

          <h2 className="about-title">
            {copy.about.titleOne}
            <br />
            {copy.about.titleTwo}
          </h2>

          <p className="about-text-primary">
            {copy.about.textOne}
          </p>

          <p className="about-text-secondary">
            {copy.about.textTwo}
          </p>

          <PrimaryButton to="/kontakt">
            {copy.learnMore}
            <svg
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </PrimaryButton>
        </div>

      </div>
    </section>
  )
}
