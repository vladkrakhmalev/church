import { motion } from "motion/react";

import { UPCOMING_EVENTS } from "../../config/eventsContent";
import {
  EVENT_MOTION,
  ITEM_MOTION,
  LIST_MOTION,
} from "../../model/presentationMotion";

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const events = UPCOMING_EVENTS.map(({ date, titles }) => {
  const parts = dateFormatter.formatToParts(new Date(date));
  return {
    date,
    titles,
    day: parts.find(({ type }) => type === "day")?.value,
    month: parts.find(({ type }) => type === "month")?.value,
  };
});

export const UpcomingSlide = (): JSX.Element => (
  <>
    <motion.h1 className="events-slide__title" variants={ITEM_MOTION}>
      Ближайшие события
    </motion.h1>
    <motion.ul
      className="events-list events-list--upcoming"
      variants={LIST_MOTION}
    >
      {events.map(({ date, day, month, titles }) => (
        <motion.li key={date} className="events-entry" variants={EVENT_MOTION}>
          <time className="events-entry__date" dateTime={date}>
            <span className="events-entry__day">{day}</span>{" "}
            <span className="events-entry__month">{month}</span>
          </time>
          <ul className="events-entry__items">
            {titles.map((title) => (
              <motion.li key={title} variants={ITEM_MOTION}>
                {title}
              </motion.li>
            ))}
          </ul>
        </motion.li>
      ))}
    </motion.ul>
  </>
);
