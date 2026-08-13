import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CalendarBlank, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { addDays, formatCompactDate, formatMonthTitle, fromDateKey, getTodayKey, toDateKey } from "../utils/formatters.js";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

function getMonthDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const dayCount = new Date(year, month + 1, 0).getDate();
  const cells = Array(firstWeekday).fill(null);
  for (let day = 1; day <= dayCount; day += 1) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function CalendarMonth({ monthDate, arrival, departure, blockedDates, onSelect }) {
  const cells = useMemo(() => getMonthDays(monthDate), [monthDate]);
  const blocked = useMemo(() => new Set(blockedDates), [blockedDates]);
  const todayKey = getTodayKey();

  return (
    <div className="calendar-month">
      <strong>{formatMonthTitle(monthDate)}</strong>
      <div className="calendar-weekdays">{WEEKDAYS.map((day) => <span key={day}>{day}</span>)}</div>
      <div className="calendar-grid">
        {cells.map((date, index) => {
          if (!date) return <span className="calendar-empty" key={`empty-${index}`} />;
          const dateKey = toDateKey(date);
          const isBlocked = blocked.has(dateKey) || dateKey < todayKey;
          const isEdge = dateKey === arrival || dateKey === departure;
          const isInRange = dateKey > arrival && dateKey < departure;
          return (
            <button
              type="button"
              key={dateKey}
              className={`${isEdge ? "is-selected" : ""} ${isInRange ? "is-in-range" : ""}`}
              disabled={isBlocked}
              aria-label={`${formatCompactDate(dateKey)}${isBlocked ? ", недоступно" : ""}`}
              onClick={() => onSelect(dateKey)}
            >
              {date.getDate()}
              {isBlocked ? <span className="busy-mark" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DateRangePicker({ arrival, departure, onChange, blockedDates = [], compact = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectionStep, setSelectionStep] = useState("arrival");
  const [rangeError, setRangeError] = useState("");
  const [popoverStyle, setPopoverStyle] = useState({});
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const date = fromDateKey(arrival);
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  const pickerRef = useRef(null);
  const popoverRef = useRef(null);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!pickerRef.current?.contains(event.target)) setIsOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return undefined;

    const positionPopover = () => {
      const trigger = pickerRef.current?.querySelector(".date-trigger");
      const popover = popoverRef.current;
      if (!trigger || !popover) return;

      const gutter = 12;
      const gap = 8;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const width = Math.min(380, viewportWidth - gutter * 2);
      const triggerRect = trigger.getBoundingClientRect();
      const left = Math.min(
        Math.max(triggerRect.left, gutter),
        viewportWidth - width - gutter,
      );
      const roomBelow = viewportHeight - triggerRect.bottom - gap - gutter;
      const roomAbove = triggerRect.top - gap - gutter;
      const naturalHeight = popover.scrollHeight;
      const opensBelow = roomBelow >= naturalHeight || (roomAbove < naturalHeight && roomBelow >= roomAbove);
      const availableHeight = Math.max(opensBelow ? roomBelow : roomAbove, 180);
      const height = Math.min(naturalHeight, availableHeight);
      const top = opensBelow
        ? triggerRect.bottom + gap
        : triggerRect.top - gap - height;

      setPopoverStyle({ left, top, width, maxHeight: availableHeight });
    };

    positionPopover();
    window.addEventListener("resize", positionPopover);
    window.addEventListener("scroll", positionPopover, true);
    return () => {
      window.removeEventListener("resize", positionPopover);
      window.removeEventListener("scroll", positionPopover, true);
    };
  }, [isOpen, visibleMonth]);

  const togglePicker = () => {
    setRangeError("");
    setSelectionStep("arrival");
    setVisibleMonth(() => {
      const date = fromDateKey(arrival);
      return new Date(date.getFullYear(), date.getMonth(), 1);
    });
    setIsOpen((current) => !current);
  };

  const selectDate = (dateKey) => {
    if (selectionStep === "arrival" || dateKey <= arrival) {
      onChange(dateKey, addDays(dateKey, 1));
      setRangeError("");
      setSelectionStep("departure");
      return;
    }

    const rangeContainsBlocked = blockedDates.some((blockedDate) => blockedDate > arrival && blockedDate < dateKey);
    if (rangeContainsBlocked) {
      setRangeError("В диапазоне есть занятые ночи");
      return;
    }

    onChange(arrival, dateKey);
    setRangeError("");
    setIsOpen(false);
  };

  return (
    <div className={`date-picker ${compact ? "is-compact" : ""}`} ref={pickerRef}>
      <div className="date-trigger">
        <button type="button" className={isOpen ? "is-active" : ""} onClick={togglePicker} aria-expanded={isOpen} aria-haspopup="dialog">
          <span>Даты</span><strong><CalendarBlank aria-hidden="true" /> {formatCompactDate(arrival)} — {formatCompactDate(departure)}</strong>
        </button>
      </div>

      {isOpen ? (
        <div className="calendar-popover" ref={popoverRef} style={popoverStyle} role="dialog" aria-label="Выбор дат поездки">
          <div className="calendar-topline">
            <div><span>Даты поездки</span><strong aria-live="polite" className={rangeError ? "calendar-error" : ""}>{rangeError || (selectionStep === "arrival" ? "Выберите начало" : "Теперь выберите конец")}</strong></div>
            <div>
              <button type="button" aria-label="Предыдущий месяц" onClick={() => setVisibleMonth((month) => addMonths(month, -1))}><CaretLeft aria-hidden="true" /></button>
              <button type="button" aria-label="Следующий месяц" onClick={() => setVisibleMonth((month) => addMonths(month, 1))}><CaretRight aria-hidden="true" /></button>
            </div>
          </div>
          <div className="calendar-months">
            <CalendarMonth monthDate={visibleMonth} arrival={arrival} departure={departure} blockedDates={blockedDates} onSelect={selectDate} />
          </div>
          <div className="calendar-legend"><span><i aria-hidden="true" /> Свободно</span><span><i className="busy" aria-hidden="true" /> Занято</span></div>
        </div>
      ) : null}
    </div>
  );
}
