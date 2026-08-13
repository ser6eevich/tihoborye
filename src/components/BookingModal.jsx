import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Minus, Plus, X } from "@phosphor-icons/react";
import { DateRangePicker } from "./DateRangePicker.jsx";
import { daysBetween, formatPrice } from "../data/cabins.js";
import { formatGuests, formatNights } from "../utils/formatters.js";

const PHONE_DIGITS = /\d/g;

export function BookingModal({ cabin, arrival, departure, guests, onDatesChange, onGuestsChange, onClose }) {
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fields, setFields] = useState({ name: "", phone: "", consent: false });
  const [errors, setErrors] = useState({});
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const consentRef = useRef(null);
  const successRef = useRef(null);
  const submitTimerRef = useRef(null);
  const nights = useMemo(() => daysBetween(arrival, departure), [arrival, departure]);
  const totalPrice = cabin.price * nights;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;
    const focusableSelector = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    nameRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll(focusableSelector)];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(submitTimerRef.current);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    if (isComplete) successRef.current?.focus();
  }, [isComplete]);

  const updateField = (field, value) => {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const submitBooking = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {};
    if (fields.name.trim().length < 2) nextErrors.name = "Укажите имя — минимум 2 символа";
    if ((fields.phone.match(PHONE_DIGITS) || []).length < 10) nextErrors.phone = "Укажите номер телефона с кодом страны";
    if (!fields.consent) nextErrors.consent = "Нужно согласие на обработку данных";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      const firstInvalidRef = nextErrors.name ? nameRef : nextErrors.phone ? phoneRef : consentRef;
      window.setTimeout(() => firstInvalidRef.current?.focus(), 0);
      return;
    }

    setIsSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setIsComplete(true);
    }, 650);
  };

  if (isComplete) {
    return (
      <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
        <section ref={dialogRef} className="booking-modal success-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" aria-describedby="booking-description">
          <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть"><X aria-hidden="true" /></button>
          <div className="success-state">
            <span className="success-icon" aria-hidden="true"><Check weight="bold" /></span>
            <p>Демо-сценарий завершён</p>
            <h2 ref={successRef} tabIndex="-1" id="booking-title">Заявка на {cabin.shortName}<br /><em>готова</em></h2>
            <p id="booking-description">В этой портфолио-версии данные никуда не отправляются. В рабочем проекте здесь появится подтверждение от владельца.</p>
            <button type="button" onClick={onClose}>Вернуться на сайт</button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" aria-describedby="booking-description">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть"><X aria-hidden="true" /></button>
        <div className="modal-image"><img src={cabin.image} width={cabin.imageWidth} height={cabin.imageHeight} alt="" loading="lazy" /></div>
        <form className="modal-body" onSubmit={submitBooking} noValidate>
          <p className="modal-kicker">Вы бронируете</p>
          <h2 id="booking-title">{cabin.name}</h2>
          <p className="sr-only" id="booking-description">Выберите даты, количество гостей и оставьте контакты для заявки.</p>
          <DateRangePicker arrival={arrival} departure={departure} onChange={onDatesChange} blockedDates={cabin.blockedDates} compact />
          <div className="guest-stepper">
            <div><span>Гости</span><strong>{formatGuests(guests)}</strong></div>
            <div>
              <button type="button" disabled={guests <= 1} onClick={() => onGuestsChange(Math.max(1, guests - 1))} aria-label="Уменьшить число гостей"><Minus aria-hidden="true" /></button>
              <button type="button" disabled={guests >= cabin.capacity} onClick={() => onGuestsChange(Math.min(cabin.capacity, guests + 1))} aria-label="Увеличить число гостей"><Plus aria-hidden="true" /></button>
            </div>
          </div>
          <div className="booking-fields">
            <label>
              <span>Имя</span>
              <input ref={nameRef} type="text" name="name" autoComplete="name" maxLength="80" value={fields.name} onChange={(event) => updateField("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder="Как к вам обращаться" />
              {errors.name ? <small id="name-error" className="field-error">{errors.name}</small> : null}
            </label>
            <label>
              <span>Телефон</span>
              <input ref={phoneRef} type="tel" name="phone" autoComplete="tel" inputMode="tel" maxLength="24" value={fields.phone} onChange={(event) => updateField("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} placeholder="+7 999 000-00-00" />
              {errors.phone ? <small id="phone-error" className="field-error">{errors.phone}</small> : null}
            </label>
          </div>
          <label className="consent-field">
            <input ref={consentRef} type="checkbox" checked={fields.consent} onChange={(event) => updateField("consent", event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} />
            <span>Соглашаюсь с обработкой персональных данных</span>
          </label>
          {errors.consent ? <small id="consent-error" className="field-error consent-error">{errors.consent}</small> : null}
          <div className="price-summary"><span>{formatPrice(cabin.price)} ₽ × {formatNights(nights)}</span><strong>{formatPrice(totalPrice)} ₽</strong></div>
          <button className="confirm-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Оформляем демо-заявку…" : "Оставить заявку"} <ArrowRight weight="bold" aria-hidden="true" /></button>
          <p className="fine-print" role="note">Демо-режим: контактные данные не отправляются и не сохраняются.</p>
        </form>
      </section>
    </div>
  );
}
