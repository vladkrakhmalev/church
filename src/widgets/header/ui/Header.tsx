"use client";

import { useState } from "react";
import clsx from "clsx";

import { MAIN_NAV_LINKS } from "@shared/config/routerConfig";
import { Logo } from "@shared/ui/logo";
import { NavLink } from "@shared/ui/nav-link";
import { Icon } from "@shared/ui/icon";

import "./Header.css";
import { Transition } from "@shared/ui/transition";

export const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <Transition isOpacity className="header__inner">
          <Logo />

          <Icon
            name={isMenuOpen ? "sr-cross" : "sr-menu-burger"}
            className="header__burger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          />

          <nav className={clsx("header__nav", { _open: isMenuOpen })}>
            {MAIN_NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                size="small"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </Transition>
      </div>
    </header>
  );
};
