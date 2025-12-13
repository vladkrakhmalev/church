import { Icon } from "@shared/ui/icon";
import { NavLink } from "@shared/ui/nav-link";

import "./Logo.css";

export const Logo = (): JSX.Element => (
  <NavLink href="#hero-section" className="logo">
    <Icon name="sr-church" className="logo__icon" />
    <span className="logo__text">
      Церковь ЕХБ <br /> г. Архангельска
    </span>
  </NavLink>
);
