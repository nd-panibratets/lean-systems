
import { useLanguage } from "../i18n"
import { PageIntro } from "../components/ui/PageIntro"
import { Solutions } from "../components/sections/Solutions"


export default function ProjectsPage() {
  const { copy } = useLanguage()
  const page = copy.pages.realizacje

  return (
    <>
      <PageIntro {...page} />
      <Solutions />

    </>
  )
}
