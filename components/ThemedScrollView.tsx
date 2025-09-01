import { Colors } from '@/constants/Colors';
import { useContext } from 'react';
import { ScrollView, type ViewProps } from 'react-native';
import { ThemeContext } from './ThemeContext';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedScrollView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const { theme } = useContext(ThemeContext);
  const themeColors = Colors[theme === "dark" ? "dark" : "light"];
  const backgroundColor = themeColors.background;

  return <ScrollView style={[{ backgroundColor }, style]} {...otherProps} />;
}
