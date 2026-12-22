const contactGoals = {
  Карта: "open_map",
  Телефон: "click_phone",
  Telegram: "open_telegram",
  Email: "click_email",
} as const;

type MetrikaContact = keyof typeof contactGoals;
type MetrikaEvent = { Раздел: string } | { Контакт: MetrikaContact };

export type MetrikaGoal =
  | (typeof contactGoals)[MetrikaContact]
  | "hero_schedule"
  | "hero_contacts"
  | "view_schedule"
  | "view_contacts";

type MetrikaCall =
  | [id: number, method: "init", options: Record<string, boolean>]
  | [id: number, method: "params", event: MetrikaEvent]
  | [id: number, method: "reachGoal", goal: MetrikaGoal];

type Metrika = ((...args: MetrikaCall) => void) & {
  a?: MetrikaCall[];
  l?: number;
};

declare global {
  interface Window {
    ym?: Metrika;
  }
}

const counterId = 114759474;
export const metrikaEnabled =
  import.meta.env.PROD &&
  ["arhchurch.ru", "www.arhchurch.ru"].includes(window.location.hostname);

export const initMetrika = (): void => {
  if (!metrikaEnabled) return;

  if (!window.ym) {
    // The tag reads queued calls and the load timestamp from window.ym.
    const queue: MetrikaCall[] = [];
    window.ym = Object.assign(
      (...args: MetrikaCall) => {
        queue.push(args);
      },
      { a: queue, l: Date.now() }
    );

    const tag = document.createElement("script");
    tag.async = true;
    // Общий скрипт Метрики содержит модуль Вебвизора.
    tag.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.append(tag);
  }

  window.ym(counterId, "init", {
    clickmap: true,
    trackHash: false,
    trackLinks: true,
    webvisor: true,
  });
};

export const trackMetrikaEvent = (event: MetrikaEvent): void => {
  if (metrikaEnabled) window.ym?.(counterId, "params", event);
};

export const trackMetrikaGoal = (goal: MetrikaGoal): void => {
  if (metrikaEnabled) window.ym?.(counterId, "reachGoal", goal);
};

export const trackMetrikaContact = (contact: MetrikaContact): void => {
  trackMetrikaGoal(contactGoals[contact]);
  trackMetrikaEvent({ Контакт: contact });
};
