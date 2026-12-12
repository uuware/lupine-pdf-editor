import { createSignal, insets, MaybeSignal, ScrollView, Text, View } from 'lupine.native.core';
import { col, Icon, IconButton, IconName, Line, router, setThemePref, SideMenu, Str, theme } from 'lupine.native.components';
import * as icons from 'lupine.core/icons';
import { APP_ICON, APP_NAME } from './brand';

const [open, setOpen] = createSignal(false);

/** The menu button in the header of the editor. */
export const MenuButton = () => <IconButton name={icons.menu} color={col('headerText')} onPress={() => setOpen(true)} testID='menu-button' />;

/** The name of the app at the top of the menu. */
const Brand = () => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16 }}>
    <View style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: col('primary') }}>
      <Icon name={APP_ICON} size={18} color={col('onPrimary')} />
    </View>
    <Text numberOfLines={1} style={{ flex: 1, fontSize: 17, fontWeight: '700', color: col('text') }}>{APP_NAME}</Text>
  </View>
);

const Item = (p: { label: Str; icon: MaybeSignal<IconName>; onPress: () => void; testID: string }) => (
  <View
    testID={p.testID} onPress={p.onPress}
    style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 42, marginHorizontal: 8, paddingHorizontal: 10, borderRadius: 8 }}
  >
    <Icon name={p.icon} size={20} color={col('sidebarText')} />
    <Text numberOfLines={1} style={{ flex: 1, fontSize: 15, color: col('sidebarText') }}>{p.label}</Text>
  </View>
);

/** The drawer: light or dark, the settings. */
export const AppMenu = () => {
  const dark = () => theme().mode === 'dark';
  const go = (path: string) => {
    setOpen(false);
    setTimeout(() => router.push(path), 120);
  };
  return (
    <SideMenu visible={open} onClose={() => setOpen(false)} testID='side-menu'>
      <View style={{ flex: 1 }}>
        <Brand />
        <Line />
        <ScrollView style={{ flex: 1 }}>
          <View style={{ paddingVertical: 8, gap: 2 }}>
            <Item
              label={() => (dark() ? 'Light mode' : 'Dark mode')} icon={() => (dark() ? icons.sun : icons.moon)}
              onPress={() => setThemePref(dark() ? 'light' : 'dark')} testID='menu-theme'
            />
            <Item label='Settings' icon={icons.settings} onPress={() => go('/settings')} testID='menu-settings' />
          </View>
        </ScrollView>
        <Text style={{ textAlign: 'center', fontSize: 12, color: col('textTertiary'), paddingTop: 12, paddingBottom: () => 12 + insets().bottom }}>Powered by Lupine.js</Text>
      </View>
    </SideMenu>
  );
};
