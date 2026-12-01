import { motion } from "motion/react";

import { GROUP_MEETINGS } from "../../config/eventsContent";
import {
  EVENT_MOTION,
  ITEM_MOTION,
  LIST_MOTION,
} from "../../model/presentationMotion";

const weekdays = [...new Set(GROUP_MEETINGS.map(({ weekday }) => weekday))];

export const GroupsSlide = ({
  groupedByWeekday,
}: {
  groupedByWeekday: boolean;
}): JSX.Element => (
  <>
    <motion.h1 className="events-slide__title" variants={ITEM_MOTION}>
      Малые группы
    </motion.h1>

    {groupedByWeekday ? (
      <motion.dl
        className="events-list events-list--calendar"
        variants={LIST_MOTION}
      >
        {weekdays.map((weekday) => (
          <motion.div
            key={weekday}
            className="events-entry"
            variants={EVENT_MOTION}
          >
            <dt className="events-entry__weekday">{weekday}</dt>
            <dd>
              <ul className="events-entry__items">
                {GROUP_MEETINGS.filter(
                  (meeting) => meeting.weekday === weekday
                ).map(({ place, time }) => (
                  <motion.li
                    key={place}
                    className="events-meeting"
                    variants={ITEM_MOTION}
                  >
                    <strong>{place}</strong>
                    <span className="events-meeting__time">{time}</span>
                  </motion.li>
                ))}
              </ul>
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    ) : (
      <motion.ul
        className="events-list events-list--groups"
        variants={LIST_MOTION}
      >
        {GROUP_MEETINGS.map(({ place, weekday, time }) => (
          <motion.li
            key={place}
            className="events-entry"
            variants={ITEM_MOTION}
          >
            <h2 className="events-entry__name">{place}</h2>
            <p className="events-entry__schedule">
              <span>{weekday}</span>
              <strong>{time}</strong>
            </p>
          </motion.li>
        ))}
      </motion.ul>
    )}
  </>
);
