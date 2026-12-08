type MetrikaEvent = { Раздел: string } | { Контакт: string };

type MetrikaCall =
  | [id: number, method: "init", options: Record<string, boolean>]
  | [id: number, method: "params", event: MetrikaEvent];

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
export const metrikaEnabled = import.meta.env.PROD;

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
    clickmap: false,
    trackHash: false,
    trackLinks: false,
    webvisor: ["arhchurch.ru", "www.arhchurch.ru"].includes(
      window.location.hostname
    ),
  });
};

export const trackMetrikaEvent = (event: MetrikaEvent): void => {
  if (metrikaEnabled) window.ym?.(counterId, "params", event);
};
