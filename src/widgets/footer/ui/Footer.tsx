"use client";

import { MAIN_NAV_LINKS } from "@shared/config/routerConfig";
import { Logo } from "@shared/ui/logo";
import { NavLink } from "@shared/ui/nav-link";
import { Transition } from "@shared/ui/transition";

import "./Footer.css";
import { CONTACTS } from "@shared/config/contacts";
import { trackMetrikaEvent } from "@shared/lib/analytics/metrika";

export const Footer = (): JSX.Element => (
  <footer className="container">
    <Transition isOpacity className="footer__content">
      <div id="footer-info-column" className="column _smaller footer__column">
        <Logo />
        <p className="text _smaller">
          Местная религиозная организация церковь евангельских христиан -
          баптистов г. Архангельска
        </p>
      </div>

      <div className="column _smaller footer__column">
        <h4 className="h4">Навигация по сайту</h4>
        {MAIN_NAV_LINKS.map((link) => (
          <NavLink key={link.href} href={link.href} size="small">
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="column _smaller footer__column">
        <h4 className="h4">Контакты</h4>

        <NavLink
          href={CONTACTS.place.value}
          size="small"
          icon="sr-marker"
          onClick={() => trackMetrikaEvent({ Контакт: "Карта" })}
        >
          {CONTACTS.place.title}
        </NavLink>

        <NavLink
          href={CONTACTS.tel.value}
          size="small"
          icon="sr-phone-call"
          onClick={() => trackMetrikaEvent({ Контакт: "Телефон" })}
        >
          {CONTACTS.tel.title}
        </NavLink>
      </div>
    </Transition>
  </footer>
);
