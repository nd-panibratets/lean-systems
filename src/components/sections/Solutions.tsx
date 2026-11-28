
import { useLanguage } from "../../i18n"


export function Solutions() {
  const { copy } = useLanguage()
  const { eyebrow, titleOne, titleTwo, intro, button, cards } =
    copy.solutions

  const images = [
    "https://images.unsplash.com/photo-1738162837401-bb283bd6ceff?w=700&h=480&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1717386255773-1e3037c81788?w=700&h=480&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1764115424769-ebdd2683d5a8?w=700&h=480&fit=crop&auto=format",
  ]

  return (
    <section className="solutions-section">
      <div className="page-container solutions-container">

        {/* Header */}
        <div className="solutions-heading">
          <div className="solutions-heading-main">
            <div className="solutions-eyebrow">
              <span className="solutions-eyebrow-line" />
              <span className="solutions-eyebrow-text">
                {eyebrow}
              </span>
            </div>

            <h2 className="solutions-title">
              {titleOne}
              <br />
              {titleTwo}
            </h2>
          </div>

          <p className="solutions-intro">
            {intro}
          </p>
        </div>

        {/* Cards */}
        <div className="solutions-grid">
          {cards.map((card, index) => (
            <article className="solution-card" key={card.title}>
              <div className="solution-card-image-wrapper">
                <img
                  src={images[index]}
                  alt={card.title}
                  className="solution-card-image"
                  loading="lazy"
                />
                <div className="solution-card-overlay" />
              </div>

              <div className="solution-card-content">                <h3 className="solution-card-title">
                {card.title}
              </h3>

                <p className="solution-card-description">
                  {card.desc}
                </p>


                <div className="solution-card-more">
                  {button}

                  <svg
                    width="13"
                    height="13"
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
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
