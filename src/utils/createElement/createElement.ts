import type { ElementOptions, ElementTagName } from './types.ts';

export default function createElement(
  tag: ElementTagName,
  options: ElementOptions = {}
): HTMLElement {
  const element = document.createElement(tag);
  if (options) {
    const { classList, attributes, children } = options;

    if (classList) {
      element.classList.add(...classList);
    }

    if (attributes) {
      for (const attributeKey in attributes) {
        element.setAttribute(attributeKey, attributes[attributeKey]);
      }
    }

    if (children) {
      element.append(...children);
    }
  }
  return element;
}
