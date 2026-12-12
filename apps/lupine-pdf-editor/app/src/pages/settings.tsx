import { ActionSheet, router, Row, Screen, Section, setThemePref, t, themePref, themes } from 'lupine.native.components';
import * as icons from 'lupine.core/icons';
import { APP_VERSION_TEXT } from '../shell/brand';

const themeName = (n: string) => ({ system: t('ln.themeSystem', 'System'), light: t('ln.themeLight', 'Light'), dark: t('ln.themeDark', 'Dark') })[n] || n;

export const Settings = () => {
  const pickTheme = async () => {
    const v = await ActionSheet.select({ title: 'Theme', selected: themePref(), options: ['system', ...Object.keys(themes)].map((n) => ({ label: themeName(n), value: n })) });
    if (v) setThemePref(v);
  };
  return (
    <Screen title='Settings' onBack={() => void router.back()} grouped testID='page-settings'>
      <Section title='Appearance'>
        <Row label='Theme' icon={icons.palette} iconColor='#5e5ce6' value={() => themeName(themePref())} onPress={pickTheme} testID='settings-theme' />
      </Section>
      <Section title='Application'>
        <Row label='Feedback & support' icon={icons.heart} iconColor='#30b0c7' onPress={() => router.push('/support')} testID='settings-support' />
        <Row label='About' icon={icons.info} iconColor='#1677ff' onPress={() => router.push('/about')} testID='settings-about' />
        <Row label='Version' value={APP_VERSION_TEXT} />
      </Section>
    </Screen>
  );
};
