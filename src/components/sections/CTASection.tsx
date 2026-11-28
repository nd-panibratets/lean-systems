
import { useLanguage } from "../../i18n"
import { PrimaryButton } from "../ui/Buttons"

export function CTASection() {
  const { copy } = useLanguage()

  return (
    <section className="cta-section">
      {/* Background */}
      <div className="cta-background" />
      <div className="cta-grid-overlay" />

      {/* Content */}
      <div className="page-container cta-layout">

        <div className="cta-content">
          <div className="cta-eyebrow">
            <span className="cta-eyebrow-line" />
            <span className="cta-eyebrow-text">
              {copy.cta.eyebrow}
            </span>
          </div>

          <h2 className="cta-title">
            {copy.cta.titleOne}
            <br />
            {copy.cta.titleTwo}
          </h2>

          <p className="cta-description">
            {copy.cta.text}
          </p>
        </div>

        <div className="cta-actions">
          <PrimaryButton to="/kontakt">
            {copy.cta.button}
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

          <div className="cta-contact">
            {copy.cta.call}{" "}
            <span className="cta-phone">
              +48 000 000 000
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
