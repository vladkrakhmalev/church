"use client";

import { ReactNode } from "react";
import clsx from "clsx";

import { Icon } from "@shared/ui/icon";
import { Transition } from "@shared/ui/transition";
import { Portal } from "@shared/ui/portal";

import "./Modal.css";

interface IProps {
  title?: string;
  children: ReactNode;
  modalClassName?: string;
  onClose: () => void;
}

export const Modal = ({
  title,
  children,
  modalClassName,
  onClose,
}: IProps): JSX.Element => (
  <Portal>
    <Transition isOpacity className="modal__overlay">
      <Transition isChildren className={clsx("modal", modalClassName)}>
        {title && <div className="modal__title">{title}</div>}

        <Icon name="sr-close" className="modal__close" onClick={onClose} />

        <div className="modal__content">{children}</div>
      </Transition>
    </Transition>
  </Portal>
);
