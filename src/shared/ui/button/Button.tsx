"use client";

import { clsx } from "clsx";
import { type ReactNode } from "react";

import { Icon } from "@shared/ui/icon";

import "./Button.css";
import { NavLink } from "../nav-link";

type TButtonVariant = "primary" | "secondary" | "glassy";

interface IProps {
  children?: ReactNode;
  variant?: TButtonVariant;
  icon?: string;
  href?: string;
  shouldOpenInNewTab?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export const Button = ({
  children,
  variant = "primary",
  icon,
  href,
  shouldOpenInNewTab,
  className,
  disabled,
  onClick,
}: IProps): JSX.Element => {
  const handleClick = () => {
    if (disabled) return;
    onClick?.();
  };

  const buttonClassName = clsx(
    "button",
    `_${variant}`,
    {
      "_with-icon": children && icon,
      "_only-icon": !children && icon,
    },
    className
  );

  const buttonContent = (
    <>
      {icon && <Icon name={icon} className="button__icon" />}
      {children}
    </>
  );

  if (href) {
    return (
      <NavLink
        href={href}
        shouldOpenInNewTab={shouldOpenInNewTab}
        className={buttonClassName}
        onClick={handleClick}
      >
        {buttonContent}
      </NavLink>
    );
  }

  return (
    <button
      type="button"
      className={buttonClassName}
      disabled={disabled}
      onClick={handleClick}
    >
      {buttonContent}
    </button>
  );
};
