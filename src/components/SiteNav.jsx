import { useState } from "react";
import { ArrowUpRight, List, Moon, Sun, X } from "@phosphor-icons/react";
import { AppLink } from "./AppLink.jsx";
import { BrandLogo } from "./BrandLogo.jsx";

export function SiteNav({ navigate, theme = "light", onBooking, colorTheme = "light", onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const goToHash = (target) => {
    setMenuOpen(false);
    window.setTimeout(() => document.querySelector(target.slice(1))?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <nav className={`topbar ${theme === "dark" ? "topbar-dark" : "topbar-light"}`} aria-label="Главная навигация">
      <AppLink className="brand" href="/" navigate={navigate} onNavigate={closeMenu} aria-label="Тихоборье — на главную"><BrandLogo /></AppLink>
      <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
        <AppLink href="/houses" navigate={navigate} onNavigate={closeMenu}>Дома</AppLink>
        <AppLink href="/#experience" navigate={navigate} onNavigate={() => goToHash("#experience")}>Что включено</AppLink>
        <AppLink href="/#place" navigate={navigate} onNavigate={() => goToHash("#place")}>Место</AppLink>
        <AppLink href="/#contacts" navigate={navigate} onNavigate={() => goToHash("#contacts")}>Контакты</AppLink>
        <button className="mobile-nav-book" type="button" onClick={() => { closeMenu(); onBooking(); }}>Забронировать <ArrowUpRight weight="bold" aria-hidden="true" /></button>
      </div>
      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={colorTheme === "light" ? "Включить тёмную тему" : "Включить светлую тему"} title={colorTheme === "light" ? "Тёмная тема" : "Светлая тема"}>{colorTheme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}</button>
        <button className="nav-book" type="button" onClick={onBooking}>Забронировать <ArrowUpRight weight="bold" aria-hidden="true" /></button>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((isOpen) => !isOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>{menuOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}</button>
      </div>
    </nav>
  );
}
