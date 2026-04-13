import './announcementBar.css'

const AnnouncementBar = () => {
  return (
    <div className="announcement-bar main-layout-margin">
      <a href="#admissions" className="announcement-bar__link">
        <span>Admission is Open. Grab your seat now</span> <img src="/public/assets/icons/Arrow.svg" alt="Arrow" />
      </a>
    </div>
  )
}

export default AnnouncementBar