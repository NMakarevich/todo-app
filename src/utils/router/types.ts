export type Route = {
  path: string;
  component: () => HTMLElement;
};

export type Routes = Route[];
