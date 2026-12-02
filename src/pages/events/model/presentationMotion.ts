import { stagger, Variants } from "motion/react";

export const SLIDE_MOTION: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { delayChildren: stagger(0.12) },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: "easeInOut" },
  },
};

export const LIST_MOTION: Variants = {
  visible: { transition: { delayChildren: stagger(0.145) } },
};

export const ITEM_MOTION: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

export const EVENT_MOTION: Variants = {
  ...ITEM_MOTION,
  visible: {
    ...ITEM_MOTION.visible,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      delayChildren: stagger(0.085, { startDelay: 0.07 }),
    },
  },
};
