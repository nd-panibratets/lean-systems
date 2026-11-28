import { Outlet } from "react-router"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { useLanguage } from "../i18n"


export default function SiteLayout() {
  const { copy } = useLanguage()

  return (
    <div className="home-page site-layout">
      <div className="frame-label">
        <div className="frame-label__text">
          {copy.frame}
        </div>
      </div>

      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}