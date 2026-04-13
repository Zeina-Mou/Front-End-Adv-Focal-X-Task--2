import { FaArrowRight } from "react-icons/fa"
import { NAVIGATE } from "../../data/navigate"
import type { NavItem } from "../../data/navigate"
import HeaderSection from "../ui/HeaderSection"
import "./ourNavigate.css"

const OurNavigate = () => {

  return (
    <section className="nav-pages">
      <HeaderSection
        badge="Explore More"
        title="Navigate through our Pages"
        description="Your gateway to discovering a wealth of valuable information about our kindergarten school. Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school"
      />

      <div className="nav-pages__grid">
        {NAVIGATE.map((item: NavItem) => (
          <div className="nav-pages__card" key={item.id}>

            <h3 className="nav-pages__card-title">{item.title}</h3>

        <div className="nav-pages__card-liner">
            <span className="nav-pages__card-liner-bar nav-pages__card-liner-bar--first" />
            <span className="nav-pages__card-liner-bar" />
            <span className="nav-pages__card-liner-bar" />
            <span className="nav-pages__card-liner-bar" />
            <span className="nav-pages__card-liner-bar" />
            <span className="nav-pages__card-liner-bar nav-pages__card-liner-bar--last" />
        </div>

            <p className="nav-pages__card-description">{item.description}</p>

            <a
              className="nav-pages__card-btn" href={item.path}
            >
              Learn More <FaArrowRight />
            </a>

          </div>
        ))}
      </div>
    </section>
  )
}

export default OurNavigate