import type { FooterProps } from '../../data/footer-type'
import './footer.css'

const Footer = ({ navData, contactItems, socialLinks, legalLinks }: FooterProps) => {
  return (
    <footer className="footer">

      {/* ── Grid ── */}
      <div className="footer__grid">

        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo-wrapper">
            <img src="/public/assets/icons/logo.svg" alt="Little Learners Academy" className="footer__logo" />
              <span className="footer__logo-title">Little Learners</span>
          </div>
          <p className="footer__brand-description">
            We believe in the power of play to foster creativity and imagination.
          </p>

          {/* Contact */}
          <div className="footer__contact">
            {contactItems.map((item, index) => (
              <div key={index} className="footer__contact-item">
                <div className="footer__contact-icon">
                  <img src={item.icon} alt={item.type} width={20} height={20} />
                </div>
                <span className="footer__contact-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="footer__links">
          {navData.map((group) => (
            <div key={group.id} className="footer__links-group">
              <h4 className="footer__links-title">{group.title}</h4>
              <ul className="footer__links-list">
                {group.links.map((link, index) => (
                  <li key={index} className="footer__links-item">
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* ── Bottom ── */}
      <div className="footer__bottom">

        <div className="footer__legal">
          {legalLinks.map((link, index) => (
            <a key={index} href={link.href}>{link.label}</a>
          ))}
        </div>

        <div className="footer__social">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`/public/assets/icons/${social.platform}.svg`}
                alt={social.platform}
                width={24}
                height={24}
              />
            </a>
          ))}
        </div>

      </div>

      {/* ── Copyright ── */}
      <p className="footer__copyright">
        Copyright © 2026 Little Learners Academy.
        <br />
        <small>(Created By Zeina)</small>
      </p>

    </footer>
  )
}

export default Footer