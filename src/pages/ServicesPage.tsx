
import { useLanguage } from "../i18n"
import { PageIntro } from "../components/ui/PageIntro"
import { CoreServices } from "../components/sections/CoreServices"
import { Capabilities } from "../components/sections/Capabilities"


export default function ServicesPage() {
  const { copy } = useLanguage()
  const page = copy.pages.uslugi

  return (
    <>
      <PageIntro {...page} />
      <CoreServices />
      <Capabilities />

    </>
  )
}
