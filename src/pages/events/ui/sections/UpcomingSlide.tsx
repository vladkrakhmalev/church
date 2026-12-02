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

export const UpcomingSlide = (): JSX.Element => (
  <>
    <motion.h1 className="events-slide__title" variants={ITEM_MOTION}>
      Ближайшие события
    </motion.h1>
    <motion.ul className="events-list" variants={LIST_MOTION}>
      {UPCOMING_EVENTS.map(({ date, titles }) => (
        <motion.li key={date} className="events-entry" variants={EVENT_MOTION}>
          <time className="events-entry__meta" dateTime={date}>
            {dateFormatter.format(new Date(date))}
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
