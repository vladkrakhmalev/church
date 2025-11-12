"use client";

import React, { useCallback, useEffect, useState } from "react";
import { type EmblaCarouselType } from "embla-carousel";

import { Button } from "@shared/ui/button";
import clsx from "clsx";

interface ISliderArrowButtonProps {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}

const SliderArrowButton: React.FC<ISliderArrowButtonProps> = ({
  direction,
  disabled,
  onClick,
}) => (
  <Button
    icon={`sr-arrow-${direction}`}
    variant="glassy"
    className={clsx("slider__button", `_${direction}`)}
    disabled={disabled}
    onClick={onClick}
  />
);

interface IProps {
  emblaApi: EmblaCarouselType;
}

export const SliderArrowButtons: React.FC<IProps> = ({ emblaApi }) => {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const onSelect = useCallback(() => {
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    onSelect();
    emblaApi.on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <>
      <SliderArrowButton
        direction="left"
        disabled={prevBtnDisabled}
        onClick={() => emblaApi.scrollPrev()}
      />
      <SliderArrowButton
        direction="right"
        disabled={nextBtnDisabled}
        onClick={() => emblaApi.scrollNext()}
      />
    </>
  );
};
