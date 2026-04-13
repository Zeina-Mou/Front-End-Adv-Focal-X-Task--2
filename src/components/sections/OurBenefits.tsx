import { BENEFITS } from "../../data/ourBenefits"
import type { Benefit } from "../../data/ourBenefits"
import HeaderSection from "../ui/HeaderSection"
import "./ourBenefits.css"

const OurBenefits = () => {
  return (
    <section className="benefits">
      <HeaderSection
        badge="Children Deserve Bright Future"
        title="Our Benefits"
        description="With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."
      />

      <div className="benefits__grid">
        {BENEFITS.map((benefit: Benefit) => (
          <div className="benefits__card" key={benefit.id}>
            <div className="benefits__card-icon">
              <img src={benefit.icon} alt={benefit.title} />
            </div>
            <div className="benefits__card-body">
              <h3 className="benefits__card-title">{benefit.title}</h3>
              <p className="benefits__card-description">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OurBenefits