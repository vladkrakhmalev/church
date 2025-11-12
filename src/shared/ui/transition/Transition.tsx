import { ReactNode } from "react";
import { easeInOut, motion, Variants } from "motion/react";

interface IProps {
  children: ReactNode;
  isChildren?: boolean;
  isOpacity?: boolean;
  className?: string;
}

export const Transition = ({
  children,
  isChildren,
  isOpacity,
  className,
}: IProps): JSX.Element => {
  const variants: Variants = {
    hidden: { opacity: 0, y: isOpacity ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.5,
        ease: easeInOut,
      },
    },
  };

  const rest = isChildren
    ? {}
    : { initial: "hidden", whileInView: "visible", exit: "hidden" };

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <motion.div variants={variants} className={className} {...rest}>
      {children}
    </motion.div>
  );
};
