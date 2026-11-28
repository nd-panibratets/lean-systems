
import { useLanguage } from "../../i18n"

export function Capabilities() {
  const { copy } = useLanguage()
  const { eyebrow, steps } = copy.capabilities

  return (
    <section className="capabilities-section">
      <div className="page-container capabilities-container">

        <div className="capabilities-heading">
          <span className="capabilities-heading-line" />
          <span className="capabilities-heading-text">
            {eyebrow}
          </span>
        </div>

        <div className="capabilities-grid">
          {steps.map((step) => (
            <div className="capability-item" key={step.num}>
              <span className="capability-number">
                {step.num}
              </span>

              <h3 className="capability-title">
                {step.title}
              </h3>

              <div className="capability-subtitle">
                {step.sub}
              </div>

              <p className="capability-description">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
