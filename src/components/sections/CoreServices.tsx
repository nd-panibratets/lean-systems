
import { Link } from "react-router"
import { useLanguage } from "../../i18n"

export function CoreServices() {
  const { copy } = useLanguage()

  const services = [
    {
      icon: (
        <svg width="26" height="26" fill="none"
          stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      title: copy.services[0].title,
      desc: copy.services[0].description,
    },
    {
      icon: (
        <svg width="26" height="26" fill="none"
          stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="3" y1="15" x2="21" y2="15" />
          <line x1="9" y1="3" x2="9" y2="21" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      ),
      title: copy.services[1].title,
      desc: copy.services[1].description,
    },
    {
      icon: (
        <svg width="26" height="26" fill="none"
          stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      title: copy.services[2].title,
      desc: copy.services[2].description,
    },
    {
      icon: (
        <svg width="26" height="26" fill="none"
          stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: copy.services[3].title,
      desc: copy.services[3].description,
    },
  ]

  return (
    <section className="services-section">
      <div className="page-container">
        <div className="services-grid">
          {services.map((service, index) => (
            <Link
              key={index}
              to="/uslugi"
              className="service-card"
            >
              <div className="service-card-icon">
                {service.icon}
              </div>

              <div className="service-card-content">
                <h3 className="service-card-title">
                  {service.title}
                </h3>
                <p className="service-card-description">
                  {service.desc}
                </p>
              </div>

              <span className="service-card-more">
                {copy.learnMore}
                <svg width="13" height="13" fill="none"
                  stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" viewBox="0 0 24 24"
                  aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
