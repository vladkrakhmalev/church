import { motion } from "motion/react";

import type { GroupMeeting } from "@entities/announcement";

import { ITEM_MOTION, LIST_MOTION } from "../../model/presentationMotion";

export const GroupsSlide = ({
  groups,
}: {
  groups: GroupMeeting[];
}): JSX.Element => (
  <>
    <motion.h1 className="events-slide__title" variants={ITEM_MOTION}>
      Малые группы
    </motion.h1>

    <motion.ul className="events-list" variants={LIST_MOTION}>
      {groups.map(({ place, weekday, time }) => (
        <motion.li
          key={JSON.stringify([place, weekday, time])}
          className="events-entry"
          variants={ITEM_MOTION}
        >
          <p className="events-entry__meta">
            {weekday} · {time}
          </p>
          <h2 className="events-entry__name">{place}</h2>
        </motion.li>
      ))}
    </motion.ul>
  </>
);
