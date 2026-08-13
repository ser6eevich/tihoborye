import { useCallback, useEffect, useState } from "react";
import { BookingModal } from "./components/BookingModal.jsx";
import { cabins } from "./data/cabins.js";
import { HomePage } from "./pages/HomePage.jsx";
import { HouseDetailPage } from "./pages/HouseDetailPage.jsx";
import { HousesPage } from "./pages/HousesPage.jsx";
import { getDefaultStay } from "./utils/formatters.js";
import { browserPath, currentAppRoute } from "./utils/paths.js";

const THEME_STORAGE_KEY = "les-doma-theme:v1";

function readStoredTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) || "light";
  } catch {
    return "light";
  }
}

function readSearchState() {
  const params = new URLSearchParams(window.location.search);
  const defaultStay = getDefaultStay();
  const arrival = params.get("arrival") || defaultStay.arrival;
  const departure = params.get("departure") || defaultStay.departure;
  return {
    arrival,
    departure: departure > arrival ? departure : defaultStay.departure,
    guests: Number(params.get("guests")) || 2,
  };
}

export function App() {
  const [initialSearch] = useState(readSearchState);
  const [colorTheme, setColorTheme] = useState(readStoredTheme);
  const [route, setRoute] = useState(currentAppRoute);
  const [arrival, setArrival] = useState(initialSearch.arrival);
  const [departure, setDeparture] = useState(initialSearch.departure);
  const [guests, setGuests] = useState(initialSearch.guests);
  const [selectedCabin, setSelectedCabin] = useState(null);

  const pathname = route.split("?")[0];

  const navigate = (nextRoute) => {
    window.history.pushState({}, "", browserPath(nextRoute));
    setRoute(nextRoute.split("#")[0] || "/");
    const nextSearch = readSearchState();
    if (nextRoute.includes("?")) {
      setArrival(nextSearch.arrival);
      setDeparture(nextSearch.departure);
      setGuests(nextSearch.guests);
    }
  };

  const openBooking = (cabin) => {
    setGuests((currentGuests) => Math.min(currentGuests, cabin.capacity));
    setSelectedCabin(cabin);
  };
  const closeBooking = useCallback(() => setSelectedCabin(null), []);

  useEffect(() => {
    const root = document.documentElement;
    const enableKeyboardFocus = (event) => {
      if (event.key === "Tab") root.classList.add("is-keyboard-nav");
    };
    const disableKeyboardFocus = () => root.classList.remove("is-keyboard-nav");

    document.addEventListener("keydown", enableKeyboardFocus, true);
    document.addEventListener("pointerdown", disableKeyboardFocus, true);
    document.addEventListener("touchstart", disableKeyboardFocus, true);
    return () => {
      document.removeEventListener("keydown", enableKeyboardFocus, true);
      document.removeEventListener("pointerdown", disableKeyboardFocus, true);
      document.removeEventListener("touchstart", disableKeyboardFocus, true);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = colorTheme;
    document.documentElement.style.colorScheme = colorTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", colorTheme === "dark" ? "#101511" : "#f2f1ea");
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, colorTheme);
    } catch {
      // Theme still works for the current visit when storage is unavailable.
    }
  }, [colorTheme]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(currentAppRoute());
      const nextSearch = readSearchState();
      setArrival(nextSearch.arrival);
      setDeparture(nextSearch.departure);
      setGuests(nextSearch.guests);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    const timer = window.setTimeout(() => {
      document.querySelectorAll("[data-reveal]").forEach((target) => observer.observe(target));
    }, 0);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = selectedCabin ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCabin]);

  const sharedProps = {
    navigate,
    arrival,
    departure,
    guests,
    onDatesChange: (nextArrival, nextDeparture) => {
      setArrival(nextArrival);
      setDeparture(nextDeparture);
    },
    onGuestsChange: setGuests,
    onBooking: openBooking,
    colorTheme,
    onThemeToggle: () => setColorTheme((currentTheme) => currentTheme === "light" ? "dark" : "light"),
  };

  let page;
  if (pathname === "/houses") {
    page = <HousesPage {...sharedProps} />;
  } else if (pathname.startsWith("/houses/")) {
    const cabinId = pathname.split("/")[2];
    const cabin = cabins.find((candidate) => candidate.id === cabinId);
    page = cabin ? <HouseDetailPage {...sharedProps} cabin={cabin} /> : <HousesPage {...sharedProps} />;
  } else {
    page = <HomePage {...sharedProps} />;
  }

  return (
    <>
      <div id="app-content" inert={selectedCabin ? true : undefined} aria-hidden={selectedCabin ? "true" : undefined}>
        {page}
      </div>
      {selectedCabin ? <BookingModal cabin={selectedCabin} arrival={arrival} departure={departure} guests={guests} onDatesChange={sharedProps.onDatesChange} onGuestsChange={setGuests} onClose={closeBooking} /> : null}
    </>
  );
}
