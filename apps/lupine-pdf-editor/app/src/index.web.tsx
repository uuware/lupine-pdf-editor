// first: it installs what the browser offers (storage), which the controls (the theme) and the app read when they start
import { runApp } from 'lupine.native.core/web';
import { onCleanup, serverRequest, View } from 'lupine.native.core';
import { router } from 'lupine.native.components';
import { App } from './app';

/** The app follows the address: the address bar shows its page (/settings), and the buttons of the browser go back and forward in it. */
export const followAddress = (base?: string) => router.followUrl(base ? { paths: true, base } : undefined);

/** The app as a page of the site (web/src/index.tsx: pageRouter.use('*', AppPage, { keep: true })); in the browser it follows the address. */
export const AppPage = () => {
  if (!serverRequest()) onCleanup(followAddress());
  return (
    <View style={{ height: '100%' }}>
      <App />
    </View>
  );
};

/** The page for GitHub Pages (web/src/lupine-pdf-editor): the app alone in its folder, without the server. */
export const start = (container: HTMLElement, base?: string) => {
  const stop = followAddress(base);
  const dispose = runApp(App, container);
  return () => {
    dispose();
    stop();
  };
};
