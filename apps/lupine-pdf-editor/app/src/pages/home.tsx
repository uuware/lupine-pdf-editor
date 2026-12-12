import { View } from 'lupine.native.core';
import { col, Header } from 'lupine.native.components';
import { APP_NAME } from '../shell/brand';
import { MenuButton } from '../shell/menu';
import { EditorView } from './editor';

export const Home = () => (
  <View testID='page-home' style={{ flex: 1, backgroundColor: col('bg') }}>
    <Header title={APP_NAME} left={<MenuButton />} />
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <EditorView />
    </View>
  </View>
);
