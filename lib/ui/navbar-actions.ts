export interface NavbarActions {
  homeHref: string;
  settingsHref: string;
  favoritesHref: string;
  historyHref: string;
  showThemeSwitcher: boolean;
  showLogout: boolean;
}

export function getNavbarActions(isPremiumMode: boolean, loggedIn: boolean): NavbarActions {
  const prefix = isPremiumMode ? '/premium' : '';

  return {
    homeHref: prefix || '/',
    settingsHref: `${prefix}/settings`,
    favoritesHref: `${prefix}/favorites`,
    historyHref: `${prefix}/history`,
    showThemeSwitcher: !isPremiumMode,
    showLogout: loggedIn,
  };
}
