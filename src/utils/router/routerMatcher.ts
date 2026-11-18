import { routes } from '../../routes.ts';

export default function routerMatcher() {
  if (!routes.length) {
    return;
  }

  const path = window.location.pathname.slice(1).split('/');

  const outlet = document.getElementById('outlet');

  for (let i = 0; i < routes.length; i++) {
    if (routes[i].path === path[0]) {
      outlet?.replaceWith(routes[i].component());
      return;
    }
  }

  window.history.pushState(null, '', '/');
}
