import { Link } from "react-router-dom";
import { MouseEvent, ReactNode } from "react";
import { Icon } from "@shared/ui/icon";
import clsx from "clsx";

import "./NavLink.css";
import { scrollToAnchor } from "@shared/lib/scroll";

interface IProps {
  href: string;
  children: ReactNode;
  size?: "small" | "medium" | "big";
  icon?: string;
  iconClassName?: string;
  className?: string;
  shouldOpenInNewTab?: boolean;
  onClick?: () => void;
}

export const NavLink = ({
  href,
  children,
  size = "medium",
  icon,
  iconClassName,
  className,
  shouldOpenInNewTab = href.startsWith("http") || false,
  onClick,
}: IProps): JSX.Element => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (href.startsWith("#")) {
      event.preventDefault();
      scrollToAnchor({ selector: href, offset: 100 });
    }
    onClick?.();
  };

  const navLinkClassName = clsx(
    "nav-link",
    `_${size}`,
    {
      "_with-icon": icon,
      "_with-style": !className,
    },
    className
  );

  if (href.startsWith("#") || href.startsWith("http")) {
    return (
      <a
        href={href}
        target={shouldOpenInNewTab ? "_blank" : undefined}
        rel={shouldOpenInNewTab ? "noopener noreferrer" : undefined}
        className={navLinkClassName}
        onClick={handleClick}
      >
        {icon && (
          <Icon name={icon} className={clsx("nav-link__icon", iconClassName)} />
        )}

        {children}
      </a>
    );
  }

  return (
    <Link
      to={href}
      target={shouldOpenInNewTab ? "_blank" : undefined}
      className={navLinkClassName}
      onClick={handleClick}
    >
      {icon && (
        <Icon name={icon} className={clsx("nav-link__icon", iconClassName)} />
      )}

      {children}
    </Link>
  );
};
