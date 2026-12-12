import { createEffect, untrack, View } from 'lupine.native.core';
import { OverlayHost, Pages, Route, syncAppearance } from 'lupine.native.components';
import { AppMenu } from './shell/menu';
import { Home } from './pages/home';
import { Settings } from './pages/settings';
import { About, Support } from './pages/about';

const tabs = [{ path: '/', page: Home }];
const routes: Route[] = [
  { path: '/settings', page: () => <Settings /> },
  { path: '/about', page: () => <About /> },
  { path: '/support', page: () => <Support /> },
];

/** The editor, a drawer with the theme and the settings; settings, about and support slide in over it. */
export const App = () => {
  untrack(syncAppearance); // before the first control is created
  createEffect(syncAppearance);
  return (
    <View style={{ flex: 1 }}>
      <Pages tabs={tabs} routes={routes} notFound={() => <Home />} />
      <AppMenu />
      <OverlayHost />
    </View>
  );
};
