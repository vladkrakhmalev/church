"use client";

import { MAIN_NAV_LINKS } from "@shared/config/routerConfig";
import { Logo } from "@shared/ui/logo";
import { NavLink } from "@shared/ui/nav-link";
import { Transition } from "@shared/ui/transition";

import "./Footer.css";

export const Footer = (): JSX.Element => (
  <footer className="container">
    <Transition isOpacity className="footer__content">
      <div id="footer-info-column" className="column _smaller footer__column">
        <Logo />
        <p className="text _smaller">
          Местная религиозная организация - церковь евангельских христиан -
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
          href="https://yandex.ru/maps/-/CLGhjN62"
          size="small"
          icon="sr-marker"
        >
          г. Архангельск, ул. Минская, д. 9
        </NavLink>

        <NavLink href="tel:+78182000000" size="small" icon="sr-phone-call">
          +7 (8182) 00-00-00
        </NavLink>
      </div>
    </Transition>
  </footer>
);
