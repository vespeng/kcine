import test from 'node:test';
import assert from 'node:assert/strict';
import { getNavbarActions } from '@/lib/ui/navbar-actions';

test('logout stays available in both modes whenever a session exists', () => {
  assert.equal(getNavbarActions(false, true).showLogout, true);
  assert.equal(getNavbarActions(true, true).showLogout, true);
  assert.equal(getNavbarActions(false, false).showLogout, false);
});

test('theme switcher is hidden only in premium mode', () => {
  assert.equal(getNavbarActions(false, true).showThemeSwitcher, true);
  assert.equal(getNavbarActions(true, true).showThemeSwitcher, false);
});

test('premium mode maps navigation links to premium routes', () => {
  const actions = getNavbarActions(true, true);

  assert.equal(actions.homeHref, '/premium');
  assert.equal(actions.settingsHref, '/premium/settings');
  assert.equal(actions.favoritesHref, '/premium/favorites');
  assert.equal(actions.historyHref, '/premium/history');
});
