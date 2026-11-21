export type ElementTagName = keyof HTMLElementTagNameMap;

export type ElementOptions = {
  classList?: string[];
  attributes?: Record<string, string>;
  children?: Array<HTMLElement | string>;
};
