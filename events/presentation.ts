import churchMark from "../public/icon.svg?raw";

const slideDuration = 15_000;
const serviceHour = 11;
const churchClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Moscow",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

type GroupPlace = string | { name: string; when: string };
type EventItem = string | { title: string; details: string };

type EventsContent = {
  period: string;
  groups: { schedule?: string; places: GroupPlace[] };
  dates: { date: string; items: EventItem[] }[];
  venueNote?: string;
};

function get<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing presentation element: ${id}`);
  return element as T;
}

function textElement(tag: "li" | "span", content: string, className = "") {
  const element = document.createElement(tag);
  element.textContent = content;
  if (className) element.className = className;
  return element;
}

function renderContent({ period, groups, dates, venueNote }: EventsContent) {
  get("period").textContent = period;
  const groupSchedule = get("groups-schedule");
  groupSchedule.textContent = groups.schedule ?? "";
  groupSchedule.hidden = !groups.schedule;
  get("groups-places").replaceChildren(
    ...groups.places.map((place) => {
      if (typeof place === "string") return textElement("li", place);
      const item = document.createElement("li");
      item.append(
        textElement("span", place.name),
        textElement("span", place.when, "group-time")
      );
      return item;
    })
  );

  const dateFormat = new Intl.DateTimeFormat("ru", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
  get("event-dates").replaceChildren(
    ...dates.map(({ date, items }) => {
      const row = document.createElement("div");
      const day = document.createElement("time");
      const list = document.createElement("ul");
      row.className = "date-row";
      day.className = "event-date";
      day.dateTime = date;
      day.textContent = dateFormat.format(new Date(date));
      list.setAttribute("role", "list");
      list.append(
        ...items.map((event) => {
          if (typeof event === "string") return textElement("li", event);
          const item = textElement("li", event.title);
          item.append(" ", textElement("span", event.details, "event-details"));
          return item;
        })
      );
      row.append(day, list);
      return row;
    })
  );

  const venue = get("venue-note");
  venue.textContent = venueNote ?? "";
  venue.hidden = !venueNote;
}

function secondsToService(now: number) {
  const parts = Object.fromEntries(
    churchClock.formatToParts(now).map(({ type, value }) => [type, value])
  );
  if (parts.weekday !== "Sun" || Number(parts.hour) !== serviceHour - 1) {
    return null;
  }
  return (60 - Number(parts.minute)) * 60 - Number(parts.second);
}

function startPresentation() {
  const slides = Array.from(document.querySelectorAll<HTMLElement>(".slide"));
  const countdown = get("countdown");
  const timer = get("timer");
  const controls = get("controls");
  const pause = get("pause");
  const fullscreen = get("fullscreen");
  let slideIndex = 0;
  let nextSlideAt = 0;
  let lastClockSecond = -1;
  let paused = false;
  let hideControls: number;

  function showSlide(index: number, now = performance.now()) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.toggleAttribute("inert", position !== slideIndex);
    });
    nextSlideAt = now + slideDuration;
  }

  function tick() {
    const slideTime = performance.now();
    if (!paused && slideTime >= nextSlideAt)
      showSlide(slideIndex + 1, slideTime);

    const now = Date.now();
    const clockSecond = Math.floor(now / 1000);
    if (clockSecond === lastClockSecond) return;
    lastClockSecond = clockSecond;
    const remaining = secondsToService(now);
    countdown.toggleAttribute("inert", remaining === null);
    if (remaining === null) return;

    const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
    const seconds = String(remaining % 60).padStart(2, "0");
    timer.textContent = `${minutes}:${seconds}`;
  }

  function togglePause() {
    paused = !paused;
    pause.textContent = paused ? "Продолжить" : "Пауза";
    if (!paused) showSlide(slideIndex);
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.fullscreenEnabled) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Embedded viewers can restrict fullscreen.
    }
  }

  function revealControls() {
    controls.classList.add("visible");
    window.clearTimeout(hideControls);
    hideControls = window.setTimeout(
      () => controls.classList.remove("visible"),
      2800
    );
  }

  const buttons = {
    previous: () => showSlide(slideIndex - 1),
    next: () => showSlide(slideIndex + 1),
    pause: togglePause,
    fullscreen: toggleFullscreen,
  };

  Object.entries(buttons).forEach(([id, action]) => {
    get(id).addEventListener("click", () => {
      action();
      revealControls();
    });
  });

  const shortcuts: Partial<Record<string, () => void | Promise<void>>> = {
    ArrowLeft: buttons.previous,
    ArrowRight: buttons.next,
    Space: togglePause,
    KeyF: toggleFullscreen,
  };

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (event.code === "Space" && event.target instanceof HTMLButtonElement)
      return;
    const action = shortcuts[event.code];
    if (!action) return;
    event.preventDefault();
    action();
    revealControls();
  });

  document.addEventListener("fullscreenchange", () => {
    fullscreen.textContent = document.fullscreenElement
      ? "Выйти из полного экрана"
      : "На весь экран";
  });
  window.addEventListener("pointermove", revealControls);
  window.addEventListener("pointerdown", revealControls);
  document.addEventListener("visibilitychange", tick);
  fullscreen.hidden = !document.fullscreenEnabled;
  controls.hidden = false;
  showSlide(0);
  tick();
  revealControls();
  window.setInterval(tick, 100);
}

function loadPresentation() {
  const status = get("status");
  try {
    const iconUrl = `data:image/svg+xml,${encodeURIComponent(churchMark)}`;
    get<HTMLLinkElement>("favicon").href = iconUrl;
    get<HTMLImageElement>("brand-mark").src = iconUrl;
    const content = JSON.parse(get("events-content").textContent ?? "null");
    renderContent(content as EventsContent);
    status.hidden = true;
    get("slides").hidden = false;
    startPresentation();
  } catch {
    status.textContent =
      "Не удалось загрузить объявления. Обновите страницу, чтобы попробовать снова.";
  }
}

loadPresentation();
