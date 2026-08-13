const compactDateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
});

const shortMonthFormatter = new Intl.DateTimeFormat("ru-RU", {
  month: "short",
});

const monthTitleFormatter = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  year: "numeric",
});

export function fromDateKey(dateKey) {
  return new Date(`${dateKey}T12:00:00`);
}

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(dateKey, amount) {
  const date = fromDateKey(dateKey);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
}

export function getTodayKey() {
  return toDateKey(new Date());
}

export function getDefaultStay() {
  const arrival = addDays(getTodayKey(), 7);
  return { arrival, departure: addDays(arrival, 3) };
}

export function formatCompactDate(dateKey) {
  return compactDateFormatter.format(fromDateKey(dateKey)).replace(" г.", "");
}

export function formatMonthTitle(date) {
  const title = monthTitleFormatter.format(date).replace(" г.", "");
  return title.charAt(0).toUpperCase() + title.slice(1);
}

export function formatShortMonth(dateKey) {
  return shortMonthFormatter.format(fromDateKey(dateKey)).replace(".", "");
}

export function formatDateRange(arrival, departure) {
  const start = fromDateKey(arrival);
  const end = fromDateKey(departure);
  const startDay = start.getDate();
  const endDay = end.getDate();

  if (start.getFullYear() !== end.getFullYear()) {
    return `${compactDateFormatter.format(start)} ${start.getFullYear()} — ${compactDateFormatter.format(end)} ${end.getFullYear()}`;
  }

  if (start.getMonth() !== end.getMonth()) {
    return `${compactDateFormatter.format(start)} — ${compactDateFormatter.format(end)}`;
  }

  const month = compactDateFormatter.formatToParts(end).find((part) => part.type === "month")?.value;
  return `${startDay}–${endDay} ${month}`;
}

export function pluralizeRu(count, forms) {
  const lastTwo = Math.abs(count) % 100;
  const last = lastTwo % 10;
  if (lastTwo > 10 && lastTwo < 20) return forms[2];
  if (last === 1) return forms[0];
  if (last > 1 && last < 5) return forms[1];
  return forms[2];
}

export function formatNights(count) {
  return `${count} ${pluralizeRu(count, ["ночь", "ночи", "ночей"])}`;
}

export function formatGuests(count) {
  return `${count} ${pluralizeRu(count, ["гость", "гостя", "гостей"])}`;
}
