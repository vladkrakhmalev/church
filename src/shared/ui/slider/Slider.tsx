"use client";

import { Key } from "react";
import clsx from "clsx";
import Autoplay, { type AutoplayOptionsType } from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { type EmblaOptionsType } from "embla-carousel";

import { SliderArrowButtons } from "./SliderArrowButtons";
import { SliderDotButtons } from "./SliderDotsButtons";

import "./Slider.css";

interface IProps<T> {
  options: EmblaOptionsType;
  slidesContent: T[];
  shouldShowArrows?: boolean;
  shouldShowDots?: boolean;
  shouldAutoPlay?: boolean;
  autoplayOptions?: AutoplayOptionsType;
  className?: string;
  slideClassName?: string;
  renderKey: (slideContent: T) => Key;
  renderSlide: (slideContent: T) => JSX.Element;
  onSlideClick?: (index: number) => void;
}

export const Slider = <T,>({
  options,
  slidesContent,
  shouldShowArrows,
  shouldShowDots,
  shouldAutoPlay,
  autoplayOptions,
  className,
  slideClassName,
  renderKey,
  renderSlide,
  onSlideClick,
}: IProps<T>): JSX.Element => {
  const plugins = shouldAutoPlay ? [Autoplay({ ...autoplayOptions })] : [];

  const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);

  return (
    <div className={clsx("slider", className)} ref={emblaRef}>
      <div className="slider__container">
        {slidesContent.map((slideContent, index) => (
          <div
            key={renderKey(slideContent)}
            className={clsx("slider__slide", slideClassName)}
            onClick={() => onSlideClick?.(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                onSlideClick?.(index);
              }
            }}
          >
            {renderSlide(slideContent)}
          </div>
        ))}
      </div>

      {shouldShowArrows && emblaApi && (
        <SliderArrowButtons emblaApi={emblaApi} />
      )}

      {shouldShowDots && emblaApi && <SliderDotButtons emblaApi={emblaApi} />}
    </div>
  );
};
