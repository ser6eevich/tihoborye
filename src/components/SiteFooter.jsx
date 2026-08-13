import { ArrowUpRight } from "@phosphor-icons/react";
import { AppLink } from "./AppLink.jsx";
import { BrandLogo } from "./BrandLogo.jsx";

export function SiteFooter({ navigate, onBooking }) {
  return (
    <footer id="contacts">
      <div className="footer-main">
        <div><AppLink className="brand footer-brand" href="/" navigate={navigate} aria-label="Тихоборье — на главную"><BrandLogo /></AppLink><p>Дома для короткой паузы<br />на Карельском перешейке.</p></div>
        <a href="mailto:hello@tihoborye.ru">hello@tihoborye.ru</a>
        <a href="tel:+79990000000">+7 999 000-00-00</a>
        <button type="button" onClick={onBooking}>Забронировать <ArrowUpRight aria-hidden="true" /></button>
      </div>
      <div className="footer-bottom"><span>© 2026 ТИХОБОРЬЕ</span><span>Концепт для портфолио · AI-assisted визуальные материалы</span><span>Правила проживания · Политика конфиденциальности</span></div>
    </footer>
  );
}
