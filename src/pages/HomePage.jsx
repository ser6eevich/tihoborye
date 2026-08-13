import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, HouseLine, MapPin, Users } from "@phosphor-icons/react";
import { SiteNav } from "../components/SiteNav.jsx";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { DateRangePicker } from "../components/DateRangePicker.jsx";
import { AppLink } from "../components/AppLink.jsx";
import { cabins, formatPrice, includedExperiences } from "../data/cabins.js";
import { formatDateRange, formatGuests } from "../utils/formatters.js";
import { assetPath } from "../utils/paths.js";

export function HomePage({ navigate, arrival, departure, guests, onDatesChange, onGuestsChange, onBooking, colorTheme, onThemeToggle }) {
  const [timeMode, setTimeMode] = useState("day");
  const dayVideoRef = useRef(null);
  const eveningVideoRef = useRef(null);
  const pauseTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(pauseTimerRef.current), []);

  const showResults = (event) => {
    event?.preventDefault();
    navigate(`/houses?arrival=${arrival}&departure=${departure}&guests=${guests}`);
  };

  const switchTimeMode = (nextMode) => {
    if (nextMode === timeMode) return;
    const currentVideo = timeMode === "day" ? dayVideoRef.current : eveningVideoRef.current;
    const nextVideo = nextMode === "day" ? dayVideoRef.current : eveningVideoRef.current;
    if (currentVideo && nextVideo) nextVideo.currentTime = currentVideo.currentTime % Math.max(nextVideo.duration || 1, 1);
    nextVideo?.play().catch(() => {});
    setTimeMode(nextMode);
    window.clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = window.setTimeout(() => currentVideo?.pause(), 950);
  };

  return (
    <div className="site-shell">
      <header className="hero" id="top">
        <video ref={dayVideoRef} className={`hero-media ${timeMode === "day" ? "is-active" : ""}`} src={assetPath("assets/hero-day-optimized.mp4")} poster={assetPath("assets/hero-day.jpg")} aria-label="A-frame дом в сосновом лесу днём" autoPlay muted loop playsInline preload="auto" />
        <video ref={eveningVideoRef} className={`hero-media ${timeMode === "evening" ? "is-active" : ""}`} src={assetPath("assets/hero-evening-optimized.mp4")} poster={assetPath("assets/hero-evening.jpg")} aria-label="Тот же A-frame дом в сосновом лесу вечером" muted loop playsInline preload="metadata" />
        <div className="hero-shade" aria-hidden="true" />
        <SiteNav navigate={navigate} theme="dark" onBooking={showResults} colorTheme={colorTheme} onThemeToggle={onThemeToggle} />

        <div className="hero-content">
          <p className="eyebrow"><MapPin weight="fill" aria-hidden="true" /> Карельский перешеек · 60 км от города</p>
          <h1>Ваши выходные<br />между <em>сосен</em></h1>
          <p className="hero-copy">Частные дома с чанами для двоих, семьи или компании. Вы приезжаете — всё остальное уже готово.</p>
          <a className="hero-link" href="#houses">Посмотреть варианты <ArrowRight weight="bold" aria-hidden="true" /></a>
        </div>

        <div className="time-switch" role="group" aria-label="Время суток">
          <button className={timeMode === "day" ? "is-active" : ""} onClick={() => switchTimeMode("day")} type="button" aria-pressed={timeMode === "day"}>День</button>
          <button className={timeMode === "evening" ? "is-active" : ""} onClick={() => switchTimeMode("evening")} type="button" aria-pressed={timeMode === "evening"}>Вечер</button>
        </div>

        <form className="availability custom-availability" onSubmit={showResults}>
          <DateRangePicker arrival={arrival} departure={departure} onChange={onDatesChange} />
          <label className="guests-field"><span>Гости</span><span className="field-value"><Users aria-hidden="true" /><select aria-label="Количество гостей" value={guests} onChange={(event) => onGuestsChange(Number(event.target.value))}>{[1,2,3,4,5,6,7,8].map((count) => <option value={count} key={count}>{formatGuests(count)}</option>)}</select></span></label>
          <button type="submit">Найти дом <ArrowRight weight="bold" aria-hidden="true" /></button>
        </form>
      </header>

      <main id="main-content">
        <section className="intro section-pad" id="place">
          <div className="section-kicker" data-reveal><span>01</span><span>Место, где становится тише</span></div>
          <div className="intro-grid">
            <h2 data-reveal>Не отель.<br />Ваш дом <em>в лесу.</em></h2>
            <div className="intro-copy" data-reveal><p>Никаких общих зон и плотного расписания. Только лес, тёплый дом и люди, которых вы выбрали сами.</p><p>До каждого дома можно доехать на обычной машине. Внутри уже есть всё для ужина, сна и долгого утра.</p></div>
          </div>
          <div className="facts" data-reveal><div><strong>60</strong><span>минут<br />от города</span></div><div><strong>9.8</strong><span>оценка<br />гостей</span></div><div><strong>24/7</strong><span>заселение<br />без ресепшена</span></div></div>
        </section>

        <section className="houses section-pad" id="houses">
          <div className="section-head" data-reveal><div><div className="section-kicker"><span>02</span><span>Выберите свой формат</span></div><h2>Три дома —<br /><em>три настроения</em></h2></div><p>Цены указаны за дом целиком. Чан, дрова, постельное бельё и финальная уборка уже включены.</p></div>
          <div className="cabin-grid">
            {cabins.map((cabin, index) => (
              <article className="cabin-card" data-reveal key={cabin.id} style={{ "--delay": `${index * 80}ms` }}>
                <AppLink className="cabin-image-wrap cabin-open" href={`/houses/${cabin.id}?arrival=${arrival}&departure=${departure}&guests=${guests}`} navigate={navigate} aria-label={`Открыть страницу ${cabin.name}`}><img src={cabin.image} width={cabin.imageWidth} height={cabin.imageHeight} loading="lazy" alt={cabin.name} /><span className="cabin-tag">{cabin.tag}</span><span className="round-arrow"><ArrowUpRight weight="bold" aria-hidden="true" /></span></AppLink>
                <div className="cabin-meta"><h3>{cabin.name}</h3><p>{cabin.description}</p><div className="cabin-specs"><span><Users aria-hidden="true" /> {cabin.capacityLabel}</span><span><HouseLine aria-hidden="true" /> {cabin.beds}</span></div><div className="cabin-price"><span>от</span><strong>{formatPrice(cabin.price)} ₽</strong><span>/ ночь</span></div></div>
              </article>
            ))}
          </div>
          <AppLink className="all-houses-link" href={`/houses?arrival=${arrival}&departure=${departure}&guests=${guests}`} navigate={navigate}>Посмотреть свободные дома <ArrowRight aria-hidden="true" /></AppLink>
        </section>

        <section className="experience-photo-section section-pad" id="experience">
          <div className="section-head" data-reveal><div><div className="section-kicker light"><span>03</span><span>Всё уже включено</span></div><h2>Вы просто<br /><em>приезжаете</em></h2></div><p>Мы подготовим дом к вашему времени — без доплат и списка дел перед поездкой.</p></div>
          <div className="experience-photo-grid">
            {includedExperiences.map((experience, index) => (
              <article className="experience-photo-card" data-reveal style={{ "--delay": `${index * 90}ms` }} key={experience.title}>
                <img src={experience.image} width={experience.imageWidth} height={experience.imageHeight} loading="lazy" alt={experience.title} />
                <div><span>{experience.number}</span><h3>{experience.title}</h3><p>{experience.copy}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="booking-cta section-pad" data-reveal><p>Ваши выбранные даты</p><h2>{formatDateRange(arrival, departure)}</h2><button type="button" onClick={showResults}>Проверить дома <ArrowUpRight weight="bold" aria-hidden="true" /></button></section>
      </main>
      <SiteFooter navigate={navigate} onBooking={showResults} />
    </div>
  );
}
