"use client";

import { NavLink } from "@shared/ui/nav-link";

import "./ContactSection.css";
import { Transition } from "@shared/ui/transition";
import { CONTACTS } from "@shared/config/contacts";
import { trackMetrikaEvent } from "@shared/lib/analytics/metrika";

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
          <NavLink
            href={CONTACTS.place.value}
            icon="sr-marker"
            onClick={() => trackMetrikaEvent({ Контакт: "Карта" })}
          >
            {CONTACTS.place.title}
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink
            href={CONTACTS.tel.value}
            icon="sr-phone-call"
            onClick={() => trackMetrikaEvent({ Контакт: "Телефон" })}
          >
            {CONTACTS.tel.title}
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink
            href={CONTACTS.tg.value}
            icon="brands-telegram"
            onClick={() => trackMetrikaEvent({ Контакт: "Telegram" })}
          >
            {CONTACTS.tg.title}
          </NavLink>
        </Transition>

        <Transition isChildren>
          <NavLink
            href={CONTACTS.mail.value}
            icon="sr-envelope"
            onClick={() => trackMetrikaEvent({ Контакт: "Email" })}
          >
            {CONTACTS.mail.title}
          </NavLink>
        </Transition>
      </Transition>
    </div>
  </section>
);
