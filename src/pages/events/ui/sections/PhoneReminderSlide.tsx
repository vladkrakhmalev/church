import { motion } from "motion/react";

import { Icon } from "@shared/ui/icon";

import { ITEM_MOTION } from "../../model/presentationMotion";

export const PhoneReminderSlide = (): JSX.Element => (
  <div className="events-reminder">
    <motion.span aria-hidden="true" variants={ITEM_MOTION}>
      <Icon name="rr-bell-slash" className="events-reminder__icon" />
    </motion.span>
    <motion.h1 className="events-slide__title" variants={ITEM_MOTION}>
      Пожалуйста, выключите звук на телефонах
    </motion.h1>
    <motion.p className="events-reminder__thanks" variants={ITEM_MOTION}>
      Спасибо!
    </motion.p>
  </div>
);
