/** @jsxImportSource lupine.web */
// The editor is a web page (DOM and canvas), so this file has the JSX of lupine.web; the page around it is lupine.native.components.
import { createEffect, onCleanup, onMount } from 'lupine.core';
import { webThemeVars } from 'lupine.web';
import { theme } from 'lupine.native.components';
import { PEditor } from 'lupine.web.components';

/** The PDF editor in the whole space under the header. */
export const EditorView = () => {
  let box: HTMLElement | undefined;
  let container!: HTMLElement;
  // the colors of the theme of the app as the CSS variables that the editor reads (--primary-bg-color ...)
  const colors = () => {
    const vars = webThemeVars(theme());
    if (box) for (const [name, value] of Object.entries(vars)) box.style.setProperty(name, String(value));
  };
  createEffect(colors);
  onMount(() => {
    colors();
    const editor = new PEditor(container, {});
    onCleanup(() => editor.destroy());
  });
  // isolation: the zoom bar that floats over the editor stays under the menu and the pages that slide in
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', isolation: 'isolate' }} ref={(el: HTMLElement) => (box = el)}>
      <div style={{ width: '100%', height: '100%' }} ref={(el: HTMLElement) => (container = el)}></div>
    </div>
  );
};
