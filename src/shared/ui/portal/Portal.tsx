import { ReactNode } from "react";
import { createPortal } from "react-dom";

interface IProps {
  children: ReactNode;
}

export const Portal = ({ children }: IProps): JSX.Element =>
  createPortal(children, document.body);
