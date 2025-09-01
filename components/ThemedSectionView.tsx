import { Colors } from '@/constants/Colors';
import { useContext } from 'react';
import { SafeAreaView, type ViewProps } from 'react-native';
import { ThemeContext } from './ThemeContext';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedSectionView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const { theme } = useContext(ThemeContext);
    const themeColors = Colors[theme === "dark" ? "dark" : "light"];
    const backgroundColor = themeColors.sectionColor;

  return <SafeAreaView style={[{ backgroundColor }, style]} {...otherProps} />;
}
