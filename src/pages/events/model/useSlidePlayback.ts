import { useCallback, useEffect, useState } from "react";

const SLIDE_DURATION = 15_000;

export const useSlidePlayback = (slideCount: number) => {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const changeSlide = useCallback(
    (offset: number) => {
      setSlide((current) => (current + offset + slideCount) % slideCount);
    },
    [slideCount]
  );

  const togglePause = useCallback(() => setPaused((current) => !current), []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => changeSlide(1), SLIDE_DURATION);
    return () => window.clearTimeout(timer);
  }, [changeSlide, paused, slide]);

  return { slide, paused, changeSlide, togglePause };
};
