import './navBar.css'
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const NAV_LINKS: { label: string; href: string }[] = [
    { label: "Home",         href: "#home" },
    { label: "About Us",     href: "#about" },
    { label: "Academics",    href: "#academics" },
    { label: "Admissions",   href: "#admissions" },
    { label: "Student Life", href: "#student-life" },
  ];

  return (
    <nav className="navbar main-layout-margin">

      <div className="navbar__bar">

        <div className="navbar__logo">
                  <img src="/public/assets/icons/logo.svg" alt="Little Learners" />
                  <h1>Little Learners</h1>
        </div>

        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="navbar__item">
              <a href={link.href} className="navbar__link">
                {link.label}
              </a>
            </li>
          ))}

          <li className="navbar__item navbar__item--contact">
            <a href="#contact" className="navbar__contact">
              Contact
            </a>
          </li>
        </ul>

        <button
          className="navbar__hamburger"
          onClick={() => setIsOpen((prev: boolean) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <img
            src={isOpen ? "/public/assets/icons/toggle.svg" : "/public/assets/icons/toggle.svg"}
            alt=""
          />
        </button>

      </div>

      <div className={`navbar__mobile-menu${isOpen ? " navbar__mobile-menu--open" : ""}`}>
        <ul className="navbar__mobile-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__mobile-link"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="navbar__mobile-contact"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      </div>

    </nav>
  );
};

export default Navbar;