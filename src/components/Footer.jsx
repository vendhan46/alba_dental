import { ArrowUp } from 'lucide-react'
import Logo from './ui/Logo.jsx'
import { brand, categories, contact, navLinks } from '../data/site.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__card">
          <div className="footer__top">
            <div className="footer__brand">
              <Logo light />
              <p>
                {brand.tagline} Gentle, transparent dental care in Adyar, Chennai.
              </p>
            </div>
            <nav className="footer__col" aria-label="Footer">
              <h2>Explore</h2>
              <ul>
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer__col">
              <h2>Treatments</h2>
              <ul>
                {categories.map((c) => (
                  <li key={c.id}>
                    <a href="#treatments">{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__col">
              <h2>Contact</h2>
              <ul>
                <li>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
                <li className="footer__muted">{contact.address}</li>
              </ul>
            </div>
          </div>

          <p className="footer__word" aria-hidden="true">
            alba<em>.</em>
          </p>

          <div className="footer__bottom">
            <span>
              © {new Date().getFullYear()} {brand.full}. Design sample — fictional clinic and content.
            </span>
            <a href="#top" className="footer__top-link">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
