import { Link } from "react-router"
import { useLanguage } from "../i18n"

export function Footer() {
  const { copy } = useLanguage()
  const footer = copy.footer

  const navLinks = [
    { label: copy.nav[1], to: "/produkty" },
    { label: copy.nav[2], to: "/uslugi" },
    { label: copy.nav[3], to: "/realizacje" },
    { label: copy.nav[4], to: "/park-maszynowy" },
    { label: copy.nav[5], to: "/kontakt" },
  ]


  return (
    <footer className="site-footer">
      <div className="page-container footer-container">
        {/* Top row */}
        <div
          className="footer-top">
          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label="LEAN SYSTEMS — home"
              className="footer-brand"
            >
              <img
                className="footer-logo"
                src={`${import.meta.env.BASE_URL}lean-systems-logo-on-dark-hq.png`}
                alt="LEAN SYSTEMS"
              />
            </Link>
            <p className="footer-description">
              {footer.descriptionOne}
              <br />
              {footer.descriptionTwo}
            </p>

            <div className="footer-socials">
              {["in", "fb", "yt"].map((sn) => (
                <div key={sn} className="footer-social">
                  <span className="footer-social-label">
                    {sn.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Navigation */}
          <div className="footer-navigation">
            <div>
              <div
                className="footer-heading">
                {footer.navigation}
              </div>
              <div className="footer-links">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="footer-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="footer-heading">
                {footer.servicesHeading}
              </div>
              <div className="footer-links">
                {footer.services.map((service) => (
                  <Link
                    key={service}
                    to="/uslugi"
                    className="footer-link"
                  >
                    {service}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-heading">
              {footer.contactHeading}
            </div>
            <div className="footer-contacts">
              {[
                {
                  icon: (
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  ),
                  sub: <circle cx="12" cy="10" r="3" />,
                  text: "ul. Przemysłowa 1\n00-000 Miasto, Polska",
                },
                {
                  icon: (
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 2.98 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
                  ),
                  text: "+48 000 000 000",
                },
                {
                  icon: (
                    <>
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </>
                  ),
                  text: "kontakt@leansystems.pl",
                },
              ].map(({ icon, sub, text }, i) => (
                <div key={i} className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <svg
                      width="15"
                      height="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      {icon}
                      {sub}
                    </svg>
                  </div>
                  <div className="footer-contact-text">
                    {text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} LEAN SYSTEMS. {footer.copyright}
          </div>


        </div>
      </div>
    </footer>
  )
}