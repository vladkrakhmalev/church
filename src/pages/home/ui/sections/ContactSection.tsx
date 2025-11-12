"use client";

import { NavLink } from "@shared/ui/nav-link";

import "./ContactSection.css";
import { Transition } from "@shared/ui/transition";

export const ContactSection = (): JSX.Element => (
  <section className="section" id="contacts">
    <div className="container contact-section__inner">
      <Transition className="contact-section__map">
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3Afcd9962b0a13e57626a75279b081f3dc62e694d4be8756142e0b1fc3359fd148&amp;source=constructor"
          width="100%"
          height="400"
          frameBorder="0"
          title="Yandex Map"
        />
      </Transition>

      <Transition isOpacity className="column">
        <Transition isChildren className="column _smaller">
          <h2 className="h2">Свяжитесь с нами</h2>
          <p className="text">
            Есть вопросы? Хотите узнать больше о нашей церкви? Мы будем рады
            помочь вам!
          </p>
        </Transition>

        <Transition isChildren>
          <NavLink href="https://yandex.ru/maps/-/CLGhjN62" icon="sr-marker">
            г. Архангельск, ул. Минская, д. 9
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink href="tel:+78182000000" icon="sr-phone-call">
            +7 (8182) 00-00-00
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink href="https://t.me/baptistarhangelsk" icon="brands-telegram">
            @baptistarhangelsk
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink href="https://t.me/baptistarhangelsk" icon="brands-telegram">
            @baptistarhangelsk
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink href="mailto:info@baptistarhangelsk.ru" icon="sr-envelope">
            info@baptistarhangelsk.ru
          </NavLink>
        </Transition>
      </Transition>
    </div>
  </section>
);
