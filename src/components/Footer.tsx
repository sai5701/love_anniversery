import { anniversaryConfig } from '../config/anniversaryConfig';

export function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-monogram">{anniversaryConfig.initials}</p>
      <p className="footer-tagline">{anniversaryConfig.tagline}</p>
      <p className="footer-note">{anniversaryConfig.footerNote}</p>
    </footer>
  );
}
