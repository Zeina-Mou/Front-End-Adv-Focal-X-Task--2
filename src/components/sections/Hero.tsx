import "./hero.css"

interface HeroStat {
  title: string
  description: string
}

interface HeroProps {
  image: string
  badge: string
  title: string
  titleHighlight: string
  description: string
  stats: HeroStat[]
}

const Hero = ({ image, badge, title, titleHighlight, description, stats }: HeroProps) => {
  return (
    <section className="hero">

      <img src={image} alt="hero" className="hero__image" />

      <div className="hero__content">

        <p className="hero__badge">{badge}</p>

        <h1 className="hero__title">
          {title}
          <span className="hero__title-highlight">{titleHighlight}</span>
        </h1>

        <p className="hero__description">{description}</p>

        <div className="hero__stats">
          {stats.map((stat, index) => (
            <div key={index} className="hero__stat">
              <h3 className="hero__stat-value">{stat.title}</h3>
              <p className="hero__stat-label">{stat.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Hero