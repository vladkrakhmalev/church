interface IOptions {
  selector: string;
  offset?: number;
}

export const scrollToAnchor = ({ selector, offset = 0 }: IOptions): void => {
  const targetElement = document.querySelector(selector);

  if (targetElement instanceof HTMLElement) {
    const elementTop =
      window.scrollY + targetElement.getBoundingClientRect().top;
    const scrollTop = Math.max(elementTop - offset, 0);
    window.scrollTo({ top: scrollTop, behavior: "smooth" });
  }
};
