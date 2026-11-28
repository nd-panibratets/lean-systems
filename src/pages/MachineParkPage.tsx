
import { useLanguage } from "../i18n"
import { PageIntro } from "../components/ui/PageIntro"
import { WhyLean } from "../components/sections/WhyLean"


export default function MachineParkPage() {
  const { copy } = useLanguage()
  const page = copy.pages.park
  const machines = copy.machines

  return (
    <>
      <PageIntro {...page} />

      <section className="machine-park-section">
        <div className="page-container machine-park-grid">
          {machines.map(([name, description], index) => (
            <article key={name} className="machine-park-card">
              <span>0{index + 1}</span>
              <h2>{name}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <WhyLean />

    </>
  )
}
