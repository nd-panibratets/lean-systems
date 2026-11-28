
import { useLanguage } from "../i18n"
import { PageIntro } from "../components/ui/PageIntro"
import { CTASection } from "../components/sections/CTASection"

export default function ContactPage() {
  const { copy } = useLanguage()
  const page = copy.pages.kontakt

  return (
    <>
      <PageIntro {...page} />
      <CTASection />
    </>
  )
}

