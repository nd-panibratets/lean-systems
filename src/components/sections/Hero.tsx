
import { useLanguage } from "../../i18n"
import { PrimaryButton, SecondaryButton } from "../ui/Buttons"

export function Hero() {
  const { copy } = useLanguage()

  return (
    <section className="hero-section">
      {/* Background */}
      <div className="hero-background" />
      <div className="hero-overlay" />
      <div className="hero-bottom-fade" />

      {/* Content */}
      <div className="page-container hero-content">

        {/* Eyebrow */}
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-line" />
          <span className="hero-eyebrow-text">
            {copy.hero.eyebrow}
          </span>
        </div>

        {/* Headline */}
        <h1 className="hero-title">
          {copy.hero.lineOne}
          <br />
          <span className="hero-title-accent">
            {copy.hero.lineTwo}
          </span>
        </h1>

        {/* Description */}
        <p className="hero-description">
          {copy.hero.process}
        </p>

        {/* Buttons */}
        <div className="hero-actions">
          <PrimaryButton to="/uslugi">
            {copy.hero.primary}
            <svg
              width="16"
              height="16"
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

          <SecondaryButton to="/realizacje">
            {copy.hero.secondary}
          </SecondaryButton>
        </div>

      </div>
    </section>
  )
}
