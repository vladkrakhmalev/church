import { CONTACTS } from "../src/shared/config/contacts/contactsConfig";

type EventsContent = {
  period: string;
  groups: { schedule: string; places: string[] };
  dates: { date: string; items: string[] }[];
};

function get<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing presentation element: ${id}`);
  return element as T;
}

function listItem(text: string) {
  const item = document.createElement("li");
  item.textContent = text;
  return item;
}

function renderContent({ period, groups, dates }: EventsContent) {
  get("period").textContent = period;
  get("groups-schedule").textContent = groups.schedule;
  get("groups-places").replaceChildren(...groups.places.map(listItem));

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
      day.dateTime = date;
      day.textContent = dateFormat.format(new Date(date));
      list.setAttribute("role", "list");
      list.append(...items.map(listItem));
      row.append(day, list);
      return row;
    })
  );

  const telegram = get<HTMLAnchorElement>("telegram-link");
  telegram.href = CONTACTS.tg.value;
  telegram.textContent = CONTACTS.tg.title;
}

function startPresentation() {
  const slides = Array.from(document.querySelectorAll<HTMLElement>(".slide"));
  const countdown = get("countdown");
  const timer = get("timer");
  const slideNumber = get("slide-number");
  const controls = get("controls");
  const pause = get("pause");
  const fullscreen = get("fullscreen");
  const end = get("end");
  const countdownDuration = 15 * 60 * 1000;
  let slideIndex = 0;
  let nextSlideAt = 0;
  let countdownEndsAt = 0;
  let paused = false;
  let hideControls: number;

  function showSlide(index: number, now = Date.now()) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.toggleAttribute("hidden", position !== slideIndex);
    });
    nextSlideAt = now + Number(slides[slideIndex].dataset.duration);
    slideNumber.textContent = `${slideIndex + 1} / ${slides.length}`;
  }

  function startCountdown() {
    countdownEndsAt = Date.now() + countdownDuration;
    timer.textContent = "15:00";
    countdown.hidden = false;
    end.hidden = false;
  }

  function endCountdown() {
    countdownEndsAt = 0;
    countdown.hidden = true;
    end.hidden = true;
  }

  function tick() {
    const now = Date.now();
    if (!paused && now >= nextSlideAt) showSlide(slideIndex + 1, now);
    if (!countdownEndsAt) return;
    if (now >= countdownEndsAt) {
      endCountdown();
      return;
    }
    const remaining = Math.ceil((countdownEndsAt - now) / 1000);
    const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
    const seconds = String(remaining % 60).padStart(2, "0");
    const stamp = `${minutes}:${seconds}`;
    if (timer.textContent !== stamp) timer.textContent = stamp;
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
    restart: startCountdown,
    end: endCountdown,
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
    KeyR: startCountdown,
    KeyS: endCountdown,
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
  fullscreen.hidden = !document.fullscreenEnabled;
  controls.hidden = false;
  showSlide(0);
  startCountdown();
  revealControls();
  window.setInterval(tick, 100);
}

async function loadPresentation() {
  const status = get("status");
  status.textContent = "Загрузка объявлений…";
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}content.json`);
    if (!response.ok)
      throw new Error(`Failed to load announcements: ${response.status}`);
    renderContent((await response.json()) as EventsContent);
    startPresentation();
    status.hidden = true;
  } catch {
    status.textContent =
      "Не удалось загрузить объявления. Обновите страницу, чтобы попробовать снова.";
  }
}

loadPresentation();
