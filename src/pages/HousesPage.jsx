import { ArrowLeft, ArrowRight, ArrowUpRight, Check, HouseLine, MapPin, Users } from "@phosphor-icons/react";
import { DateRangePicker } from "../components/DateRangePicker.jsx";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteNav } from "../components/SiteNav.jsx";
import { AppLink } from "../components/AppLink.jsx";
import { cabins, daysBetween, formatPrice } from "../data/cabins.js";
import { formatDateRange, formatGuests, formatNights, formatShortMonth, getDefaultStay, pluralizeRu } from "../utils/formatters.js";

export function HousesPage({ navigate, arrival, departure, guests, onDatesChange, onGuestsChange, onBooking, colorTheme, onThemeToggle }) {
  const capacityMatches = cabins.filter((cabin) => cabin.capacity >= guests);
  const matchingCabins = capacityMatches.filter((cabin) => !cabin.blockedDates.some((date) => date >= arrival && date < departure));
  const nights = daysBetween(arrival, departure);

  return (
    <div className="inner-page">
      <SiteNav navigate={navigate} theme="light" onBooking={() => matchingCabins[0] && onBooking(matchingCabins[0])} colorTheme={colorTheme} onThemeToggle={onThemeToggle} />
      <main className="results-main" id="main-content">
        <AppLink className="text-back" href="/" navigate={navigate}><ArrowLeft aria-hidden="true" /> На главную</AppLink>
        <div className="results-heading">
          <div><p className="page-kicker">Свободные дома</p><h1>Выберите дом<br /><em>на свои даты</em></h1></div>
          <p>{formatDateRange(arrival, departure)} · {formatNights(nights)}<br />Карельский перешеек</p>
        </div>

        <section className="results-search" aria-label="Параметры поиска">
          <DateRangePicker arrival={arrival} departure={departure} onChange={onDatesChange} compact />
          <label className="results-guests"><span>Гости</span><strong><Users aria-hidden="true" /><select aria-label="Количество гостей" value={guests} onChange={(event) => onGuestsChange(Number(event.target.value))}>{[1,2,3,4,5,6,7,8].map((count) => <option value={count} key={count}>{formatGuests(count)}</option>)}</select></strong></label>
          <button type="button" onClick={() => navigate(`/houses?arrival=${arrival}&departure=${departure}&guests=${guests}`)}>Обновить поиск <ArrowRight aria-hidden="true" /></button>
        </section>

        <div className="results-summary"><span><Check weight="bold" aria-hidden="true" /> {matchingCabins.length ? `${matchingCabins.length} ${pluralizeRu(matchingCabins.length, ["подходящий дом", "подходящих дома", "подходящих домов"])}` : "Нет подходящих домов"}</span><span>Цены за дом целиком</span></div>

        {matchingCabins.length ? (
          <div className="results-list">
            {matchingCabins.map((cabin) => (
              <article className="result-card" key={cabin.id}>
                <div className="result-image"><img src={cabin.image} width={cabin.imageWidth} height={cabin.imageHeight} loading="lazy" alt={cabin.name} /><span>{cabin.tag}</span></div>
                <div className="result-content">
                  <div className="result-title-row"><div><p><MapPin aria-hidden="true" /> {cabin.location}</p><h2>{cabin.name}</h2></div><AppLink href={`/houses/${cabin.id}?arrival=${arrival}&departure=${departure}&guests=${guests}`} navigate={navigate} aria-label={`Подробнее о ${cabin.name}`}><ArrowUpRight aria-hidden="true" /></AppLink></div>
                  <p className="result-description">{cabin.description}</p>
                  <div className="result-specs"><span><Users aria-hidden="true" /> {cabin.capacityLabel}</span><span><HouseLine aria-hidden="true" /> {cabin.beds}</span><span>{cabin.area}</span></div>
                  <div className="availability-strip"><span>Выбранные даты доступны</span><div><span>{arrival.slice(8)}<small>{formatShortMonth(arrival)}</small></span><i aria-hidden="true">—</i><span>{departure.slice(8)}<small>{formatShortMonth(departure)}</small></span></div></div>
                  <div className="result-footer"><div><span>{formatNights(nights)}</span><strong>{formatPrice(cabin.price * nights)} ₽</strong></div><button type="button" onClick={() => onBooking(cabin)}>Забронировать <ArrowRight aria-hidden="true" /></button></div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <section className="empty-results"><span>{capacityMatches.length ? "На выбранные даты всё занято" : `Для ${formatGuests(guests)} нужен дом побольше`}</span><h2>{capacityMatches.length ? <>Попробуйте другие<br /><em>даты поездки</em></> : <>Уменьшите<br /><em>число гостей</em></>}</h2><button type="button" onClick={() => { const defaultStay = getDefaultStay(); capacityMatches.length ? onDatesChange(defaultStay.arrival, defaultStay.departure) : onGuestsChange(2); }}>{capacityMatches.length ? "Показать ближайшие даты" : "Показать дома для двоих"}</button></section>
        )}
      </main>
      <SiteFooter navigate={navigate} onBooking={() => matchingCabins[0] && onBooking(matchingCabins[0])} />
    </div>
  );
}
