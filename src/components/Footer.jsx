import { FOOTER_LINKS } from '../data.js';
import { Logo } from './ui.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo light />
        <nav className="footer__nav">
          {FOOTER_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="footer__copy">Copyright © 2022 Picto.</p>
      </div>
    </footer>
  );
}
