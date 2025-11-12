import { Icon } from "@shared/ui/icon";
import { Slider } from "@shared/ui/slider";
import { TImage } from "@shared/types/images";
import { Transition } from "@shared/ui/transition";

import { SCHEDULE_ITEMS } from "../../config/homePageConstants";

import "./ScheduleSection.css";

export const ScheduleSection = (): JSX.Element => {
  const renderSlide = (image: TImage) => (
    <img
      src={image.src}
      alt={image.alt}
      className="schedule-section__card-image"
    />
  );

  return (
    <section id="schedule" className="section">
      <div className="container">
        <Transition>
          <div className="schedule-section__header">
            <h2 className="h2">Расписание собраний</h2>
            <p className="text">
              Приглашаем вас присоединиться к нашим богослужениям и мероприятиям
            </p>
          </div>
        </Transition>

        <Transition isOpacity className="schedule-section__cards">
          {SCHEDULE_ITEMS.map((item) => (
            <Transition
              key={item.id}
              isChildren
              className="schedule-section__card"
            >
              <Slider
                options={{ loop: true }}
                slidesContent={item.images}
                shouldShowDots
                className="schedule-section__slider"
                slideClassName="schedule-section__slide"
                renderKey={(image) => image.id}
                renderSlide={renderSlide}
              />

              <div className="schedule-section__card-content">
                <p className="schedule-section__card-time">
                  <Icon
                    name="sr-calendar-day"
                    className="schedule-section__card-icon"
                  />
                  {item.time}
                </p>
                <h3 className="h3">{item.title}</h3>
                <p className="text">{item.description}</p>
              </div>
            </Transition>
          ))}
        </Transition>
      </div>
    </section>
  );
};
