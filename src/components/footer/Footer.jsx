import { LogoMark } from '@/components/ui'
import { copyright, footerColumns, launchMarkets, legalNote, socialLinks, supportContact } from '@/data/footer'
import FooterColumn from './FooterColumn'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <LogoMark size={88} className="footer__mark" />
          <div className="footer__columns">
            {footerColumns.map((column) => (
              <FooterColumn key={column.title} {...column} />
            ))}
          </div>
        </div>

        <div className="footer__markets">
          {[...launchMarkets, supportContact].map(({ title, lines }) => (
            <div key={title} className="footer__market">
              <h3>{title}</h3>
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__strong">{copyright}</p>
          <ul className="footer__social">
            {socialLinks.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a href={href} aria-label={label}>
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="footer__note footer__strong">{legalNote}</p>
      </div>

      <p className="footer__wordmark" aria-hidden="true">
        Autowave
      </p>
    </footer>
  )
}
