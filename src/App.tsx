import './App.css'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Navbar from './components/layout/NavBar'
import Footer from './components/sections/Footer'
import Hero from './components/sections/Hero'
import OurBenefits from './components/sections/OurBenefits'
import OurFaq from './components/sections/OurFaq'
import OurNavigate from './components/sections/OurNavigate'
import OurTestimonials from './components/sections/OurTestimonials'
import {
  footerNavData,
  footerContactItems,
  footerSocialLinks,
  footerLegalLinks,
} from './data/footer'

function App() {

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <Hero
        image="/public/assets/images/Hero.png"
        badge="Welcome to Little Learners Academy"
        title="Where Young Minds Blossom and "
        titleHighlight="Dreams Take Flight."
        description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"
        stats={[
          { title: "+7000", description: "Students Passed Out" },
          { title: "+37",   description: "Awards & Recognitions" },
          { title: "+15",   description: "Experience Educators" },
        ]}
      />
      <OurBenefits />
      <OurTestimonials />
      <OurFaq />
      <OurNavigate />
      <Footer
        navData={footerNavData}
        contactItems={footerContactItems}
        socialLinks={footerSocialLinks}
        legalLinks={footerLegalLinks}
      />
    </>
  )
}

export default App
