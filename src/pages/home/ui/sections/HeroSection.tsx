"use client";

import { Button } from "@shared/ui/button";
import { Transition } from "@shared/ui/transition";

import "./HeroSection.css";

export const HeroSection = (): JSX.Element => (
  <section id="hero-section" className="hero-section section">
    <Transition isOpacity>
      <div className="hero-section__wrapper">
        <div className="container">
          <Transition isOpacity className="hero-section__content">
            <Transition isChildren>
              <h1 className="h1">
                Добро пожаловать в Баптистскую Церковь г. Архангельска
              </h1>
            </Transition>

            <Transition isChildren>
              <p className="text">
                Мы — община верующих людей, объединённых любовью к Богу и
                ближним. Приглашаем вас присоединиться к нашим богослужениям и
                узнать больше о вере
              </p>
            </Transition>

            <Transition isChildren>
              <div className="hero-section__actions">
                <Button icon="sr-arrow-down" href="#schedule" variant="primary">
                  Расписание служений
                </Button>
                <Button
                  icon="sr-arrow-down"
                  href="#contacts"
                  variant="secondary"
                >
                  Связаться с нами
                </Button>
              </div>
            </Transition>
          </Transition>
        </div>
      </div>
    </Transition>
  </section>
);
