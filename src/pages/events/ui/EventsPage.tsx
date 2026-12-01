import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "motion/react";

import { Icon } from "@shared/ui/icon";

import telegramQr from "../assets/telegram-qr.png";
import { ITEM_MOTION, SLIDE_MOTION } from "../model/presentationMotion";
import {
  SERVICE_START_HOUR,
  useServiceCountdown,
} from "../model/useServiceCountdown";
import { useSlidePlayback } from "../model/useSlidePlayback";
import { GroupsSlide } from "./sections/GroupsSlide";
import { UpcomingSlide } from "./sections/UpcomingSlide";

import "./EventsPage.css";

const SLIDE_COUNT = 3;
const PAGE_TITLE = "Объявления · Церковь ЕХБ Архангельска";

const formatCountdown = (seconds: number): string =>
  [Math.floor(seconds / 60), seconds % 60]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");

export const EventsPage = (): JSX.Element => {
  const { search } = useLocation();
  const prototype = new URLSearchParams(search).get("design");
  const design =
    prototype === "cards" || prototype === "calendar" ? prototype : "lines";

  const countdown = useServiceCountdown();
  const { slide, paused, changeSlide, togglePause } =
    useSlidePlayback(SLIDE_COUNT);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideControls = useRef<number>();

  const showControls = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(hideControls.current);
    hideControls.current = window.setTimeout(
      () => setControlsVisible(false),
      2800
    );
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.fullscreenEnabled) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Some embedded displays prohibit fullscreen.
    }
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    const onFullscreenChange = () =>
      setFullscreen(Boolean(document.fullscreenElement));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat)
        return;

      if (event.code === "ArrowLeft") changeSlide(-1);
      else if (event.code === "ArrowRight") changeSlide(1);
      else if (event.code === "KeyF") toggleFullscreen();
      else if (
        event.code === "Space" &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        togglePause();
      } else return;

      event.preventDefault();
      showControls();
    };

    showControls();
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    return () => {
      document.title = previousTitle;
      window.clearTimeout(hideControls.current);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [changeSlide, showControls, toggleFullscreen, togglePause]);

  const slides = [
    <GroupsSlide groupedByWeekday={design === "calendar"} />,
    <UpcomingSlide />,
    <>
      <motion.h1 className="events-slide__title" variants={ITEM_MOTION}>
        Церковь в Telegram
      </motion.h1>
      <motion.img
        className="events-slide__qr"
        src={telegramQr}
        alt="QR-код для связи с церковью в Telegram"
        width="330"
        height="330"
        variants={ITEM_MOTION}
      />
    </>,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main
        className="events-deck"
        data-design={design}
        data-countdown={countdown !== null}
        onPointerDown={showControls}
        onPointerMove={showControls}
      >
        <header className="events-deck__brand">
          <span aria-hidden="true">
            <Icon name="sr-church" className="events-deck__brand-icon" />
          </span>
          <div>
            <strong>Церковь ЕХБ</strong>
            <span>г. Архангельска</span>
          </div>
        </header>

        <div className="events-deck__stage">
          <div className="events-deck__clock">
            <AnimatePresence initial={false}>
              {countdown !== null ? (
                <motion.aside
                  className="events-clock"
                  aria-labelledby="events-clock-label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p id="events-clock-label">До начала богослужения</p>
                  <p
                    className="events-clock__digits"
                    role="timer"
                    aria-labelledby="events-clock-label"
                  >
                    {formatCountdown(countdown)}
                  </p>
                  <p>
                    Начало в{" "}
                    <time dateTime={`${SERVICE_START_HOUR}:00`}>
                      {SERVICE_START_HOUR}:00
                    </time>
                  </p>
                </motion.aside>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="events-deck__slides">
            <AnimatePresence mode="wait">
              <motion.section
                key={slide}
                className="events-slide"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={SLIDE_MOTION}
              >
                {slides[slide]}
              </motion.section>
            </AnimatePresence>
          </div>
        </div>

        <nav
          className="events-deck__controls"
          data-visible={controlsVisible}
          aria-label="Управление показом"
        >
          <button
            type="button"
            aria-label="Предыдущий слайд"
            onClick={() => changeSlide(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Следующий слайд"
            onClick={() => changeSlide(1)}
          >
            →
          </button>
          <button type="button" aria-pressed={paused} onClick={togglePause}>
            {paused ? "Продолжить" : "Пауза"}
          </button>
          {document.fullscreenEnabled ? (
            <button type="button" onClick={toggleFullscreen}>
              {fullscreen ? "Выйти из полного экрана" : "На весь экран"}
            </button>
          ) : null}
        </nav>
      </main>
    </MotionConfig>
  );
};
