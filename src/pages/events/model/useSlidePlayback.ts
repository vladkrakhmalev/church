import { useCallback, useEffect, useState } from "react";

const SLIDE_DURATION = 15_000;

export const useSlidePlayback = (slideIds: string[]) => {
  const [activeId, setActiveId] = useState(slideIds[0]);
  const [paused, setPaused] = useState(false);
  const slide = Math.max(0, slideIds.indexOf(activeId));
  const currentId = slideIds[slide];

  const changeSlide = useCallback(
    (offset: number) => {
      setActiveId((previousId) => {
        const current = Math.max(0, slideIds.indexOf(previousId));
        return slideIds[(current + offset + slideIds.length) % slideIds.length];
      });
    },
    [slideIds]
  );

  const togglePause = useCallback(() => setPaused((current) => !current), []);

  useEffect(() => {
    if (activeId !== currentId) setActiveId(currentId);
  }, [activeId, currentId]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => changeSlide(1), SLIDE_DURATION);
    return () => window.clearTimeout(timer);
  }, [changeSlide, paused, currentId]);

  return { slide, paused, changeSlide, togglePause };
};
