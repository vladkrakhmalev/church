"use client";

import React, { useCallback, useEffect, useState } from "react";
import { type EmblaCarouselType } from "embla-carousel";
import clsx from "clsx";

interface IProps {
  emblaApi: EmblaCarouselType;
}

export const SliderDotButtons: React.FC<IProps> = ({ emblaApi }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback(() => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    onInit();
    onSelect();
    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <div className="slider__dots">
      {scrollSnaps.map((snap, index) => (
        <button
          key={snap}
          type="button"
          aria-label="Dot button"
          className={clsx("slider__dot", { _active: activeIndex === index })}
          onClick={() => emblaApi.scrollTo(index)}
        />
      ))}
    </div>
  );
};
