import { openURL, View } from 'lupine.native.core';
import { Button, col, Icon, router, Screen, T } from 'lupine.native.components';
import * as icons from 'lupine.core/icons';
import { APP_ICON, APP_NAME, APP_VERSION_TEXT } from '../shell/brand';

/** A page with the icon, the name and a text, and a button to GitHub. */
export const InfoPage = (p: { title: string; heading: string; text: string; button: string; testID: string }) => (
  <Screen title={p.title} onBack={() => void router.back()} padded grouped testID={p.testID}>
    <View style={{ alignItems: 'center', gap: 12, paddingTop: 24, width: '100%', maxWidth: 520, alignSelf: 'center' }}>
      <View style={{ width: 80, height: 80, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: col('primary') }}>
        <Icon name={APP_ICON} size={44} color={col('onPrimary')} />
      </View>
      <T kind='title' style={{ fontSize: 24 }}>{p.heading}</T>
      <T style={{ textAlign: 'center', lineHeight: 24, marginVertical: 16 }}>{p.text}</T>
      <Button title={p.button} kind='outline' icon={icons.link} onPress={() => openURL('https://github.com/uuware/lupine.js')} />
    </View>
  </Screen>
);

export const About = () => (
  <InfoPage
    title='About' heading={APP_NAME} testID='page-about' button='Learn more'
    text={`Version ${APP_VERSION_TEXT}. This is a demo application built with the full-stack framework Lupine.js.`}
  />
);

export const Support = () => (
  <InfoPage
    title='Support' heading='Feedback & support' testID='page-support' button='View on GitHub'
    text={`Thanks for trying out the ${APP_NAME} demo! It was built to show what the open-source full-stack framework Lupine.js can do. If you find it interesting, visit the repository for more demos; a star is highly appreciated and encourages our work.`}
  />
);
