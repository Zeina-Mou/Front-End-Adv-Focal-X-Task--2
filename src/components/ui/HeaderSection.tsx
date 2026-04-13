import "./headerSection.css"

interface HeaderSectionProps {
  badge: string
  title: string
  description: string
}

const HeaderSection = ({ badge, title, description }: HeaderSectionProps) => {
  return (
    <div className="header-section">
        <p className="header-section__badge">{badge}</p>
        <h2 className="header-section__title">{title}</h2>
        <p className="header-section__description">{description}</p>
    </div>
  )
}

export default HeaderSection