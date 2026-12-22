"use client";

import { Button } from "@shared/ui/button";
import { Transition } from "@shared/ui/transition";
import { trackMetrikaGoal } from "@shared/lib/analytics/metrika";

import "./HeroSection.css";

export const HeroSection = (): JSX.Element => (
  <section id="hero-section" className="hero-section section">
    <Transition isOpacity>
      <div className="hero-section__wrapper">
        <div className="container">
          <Transition isOpacity className="hero-section__content">
            <Transition isChildren>
              <h1 className="h1">Добро пожаловать в церковь в Архангельске</h1>
            </Transition>

            <Transition isChildren>
              <p className="text">
                Мы — община верующих людей, которые стремяться возрастать в
                любови к Богу и ближним. Приглашаем вас присоединиться к нашим
                богослужениям.
              </p>
            </Transition>

            <Transition isChildren>
              <div className="hero-section__actions">
                <Button
                  icon="sr-arrow-down"
                  href="#schedule"
                  variant="primary"
                  onClick={() => trackMetrikaGoal("hero_schedule")}
                >
                  Расписание служений
                </Button>
                <Button
                  icon="sr-arrow-down"
                  href="#contacts"
                  variant="secondary"
                  onClick={() => trackMetrikaGoal("hero_contacts")}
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
