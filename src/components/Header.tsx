import { useState } from "react"
import { Link, useLocation } from "react-router"
import { type Language, useLanguage } from "../i18n"


export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { language, setLanguage, copy } = useLanguage()
  const paths = [
    "/",
    "/produkty",
    "/uslugi",
    "/realizacje",
    "/park-maszynowy",
    "/kontakt",
  ]
  const navItems = copy.nav.map((label, index) => ({ label, to: paths[index] }))

  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Link className="header-brand" to="/" aria-label="LEAN SYSTEMS — home">
          <img src={`${import.meta.env.BASE_URL}lean-systems-logo-on-dark-hq.png`}
            alt="LEAN SYSTEMS" />
        </Link>

        {/* Navigation */}
        <nav className={`header-nav ${mobileMenuOpen ? "is-open" : ""}`}>
          {navItems.map((item) => {
            const active = location.pathname === item.to

            return (
              <Link
                key={item.to}
                to={item.to}
                className={active ? "is-active" : ""}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>


        <div className="header-controls">
          <div className="language-switcher" aria-label={copy.language}>
            {(["pl", "en", "de", "ru"] as Language[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                className={language === item ? "is-active" : ""}
                aria-pressed={language === item}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`tablet-menu ${mobileMenuOpen ? "is-open" : ""}`}
            aria-label={mobileMenuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}