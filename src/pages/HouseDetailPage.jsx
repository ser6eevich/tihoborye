import { ArrowLeft, ArrowRight, Check, Fire, HouseLine, MapPin, Users } from "@phosphor-icons/react";
import { DateRangePicker } from "../components/DateRangePicker.jsx";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteNav } from "../components/SiteNav.jsx";
import { AppLink } from "../components/AppLink.jsx";
import { daysBetween, formatPrice, includedExperiences } from "../data/cabins.js";
import { formatGuests, formatNights } from "../utils/formatters.js";

export function HouseDetailPage({ cabin, navigate, arrival, departure, guests, onDatesChange, onGuestsChange, onBooking, colorTheme, onThemeToggle }) {
  const nights = daysBetween(arrival, departure);

  return (
    <div className="inner-page detail-page">
      <SiteNav navigate={navigate} theme="light" onBooking={() => onBooking(cabin)} colorTheme={colorTheme} onThemeToggle={onThemeToggle} />
      <main id="main-content">
        <section className="detail-hero">
          <img src={cabin.image} width={cabin.imageWidth} height={cabin.imageHeight} fetchPriority="high" alt={cabin.name} />
          <div className="detail-image-shade" aria-hidden="true" />
          <AppLink className="detail-back" href={`/houses?arrival=${arrival}&departure=${departure}&guests=${guests}`} navigate={navigate}><ArrowLeft aria-hidden="true" /> К списку домов</AppLink>
          <div className="detail-title"><p>{cabin.tag}</p><h1>{cabin.name}</h1><span><MapPin aria-hidden="true" /> {cabin.location}</span></div>
          <div className="detail-price"><span>от</span><strong>{formatPrice(cabin.price)} ₽</strong><span>за ночь</span></div>
        </section>

        <section className="detail-layout section-pad">
          <div className="detail-copy">
            <div className="detail-spec-row"><span><Users aria-hidden="true" /> {cabin.capacityLabel}</span><span><HouseLine aria-hidden="true" /> {cabin.beds}</span><span>{cabin.area}</span></div>
            <h2>Дом для тех,<br />кто хочет <em>{cabin.id === "duo" ? "тишины" : cabin.id === "pine" ? "быть рядом" : "собраться"}</em></h2>
            <p className="detail-lead">{cabin.longDescription}</p>
            <div className="detail-included-list">
              {["Чан и повторный нагрев", "Комплект дров для камина", "Завтрак на первое утро", "Финальная уборка"].map((service) => <span key={service}><Check weight="bold" aria-hidden="true" /> {service}</span>)}
            </div>
          </div>

          <aside className="detail-booking-panel">
            <p>Проверить даты</p>
            <h3>{formatPrice(cabin.price)} ₽ <span>/ ночь</span></h3>
            <DateRangePicker arrival={arrival} departure={departure} onChange={onDatesChange} blockedDates={cabin.blockedDates} compact />
            <label className="detail-guests"><span>Гости</span><strong><Users aria-hidden="true" /><select aria-label="Количество гостей" value={Math.min(guests, cabin.capacity)} onChange={(event) => onGuestsChange(Number(event.target.value))}>{Array.from({ length: cabin.capacity }, (_, index) => index + 1).map((count) => <option value={count} key={count}>{formatGuests(count)}</option>)}</select></strong></label>
            <div className="detail-total"><span>{formatNights(nights)}</span><strong>{formatPrice(cabin.price * nights)} ₽</strong></div>
            <button type="button" onClick={() => onBooking(cabin)}>Забронировать {cabin.shortName} <ArrowRight aria-hidden="true" /></button>
            <small>Демо-заявка без оплаты и передачи данных</small>
          </aside>
        </section>

        <section className="detail-gallery section-pad">
          <div className="section-kicker"><span>02</span><span>В доме и вокруг</span></div>
          <div className="detail-gallery-grid">
            <figure className="detail-gallery-main"><img src={includedExperiences[0].image} width={includedExperiences[0].imageWidth} height={includedExperiences[0].imageHeight} loading="lazy" alt="Горячий чан рядом с домом" /><figcaption><Fire aria-hidden="true" /> Горячий чан подготовим к приезду</figcaption></figure>
            <figure><img src={includedExperiences[2].image} width={includedExperiences[2].imageWidth} height={includedExperiences[2].imageHeight} loading="lazy" alt="Завтрак в доме" /><figcaption>Завтрак уже внутри</figcaption></figure>
            <figure><img src={includedExperiences[1].image} width={includedExperiences[1].imageWidth} height={includedExperiences[1].imageHeight} loading="lazy" alt="Лесная тропа рядом с домом" /><figcaption>Лес начинается у террасы</figcaption></figure>
          </div>
        </section>
      </main>
      <SiteFooter navigate={navigate} onBooking={() => onBooking(cabin)} />
    </div>
  );
}
