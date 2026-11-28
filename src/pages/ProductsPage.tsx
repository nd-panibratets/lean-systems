
import { useLanguage } from "../i18n"
import { PageIntro } from "../components/ui/PageIntro"
import { Solutions } from "../components/sections/Solutions"


export default function ProductsPage() {
  const { copy } = useLanguage()
  const page = copy.pages.produkty

  return (
    <>
      <PageIntro {...page} />
      <Solutions />

    </>
  )
}
