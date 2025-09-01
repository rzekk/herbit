/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    placeholderText: '#4a4a4aff',
    background: '#fff',
    sectionColor: '#f3f3f3ff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    buttonOutline: '#ced3d4ff',
    button: '#f7f7f7ff'
  },
  dark: {
    text: '#ECEDEE',
    placeholderText: 'rgba(156, 156, 156, 1)',
    background: '#151718',
    sectionColor: '#22221fff',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    buttonOutline: '#383D3F',
    button: '#1b1c1dff'
  },
};
