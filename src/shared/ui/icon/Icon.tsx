"use client";

import clsx from "clsx";
import { KeyboardEvent } from "react";

import "./Icon.css";

interface IProps {
  name: string;
  className?: string;
  onClick?: () => void;
}

export const Icon = ({ name, className, onClick }: IProps): JSX.Element => {
  const classNames = clsx(`icon fi fi-${name}`, className);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === "Enter") onClick?.();
  };

  if (onClick) {
    return (
      <i
        role="button"
        tabIndex={0}
        className={classNames}
        aria-label={name}
        onClick={onClick}
        onKeyDown={handleKeyDown}
      />
    );
  }

  return <i className={classNames} />;
};
