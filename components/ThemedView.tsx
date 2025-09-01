import { ThemeContext } from '@/components/ThemeContext';
import { Colors } from '@/constants/Colors';
import { useContext } from 'react';
import { SafeAreaView, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const { theme } = useContext(ThemeContext);
  const themeColors = Colors[theme === "dark" ? "dark" : "light"];
  const backgroundColor = themeColors.background;

  return <SafeAreaView style={[{ backgroundColor }, style]} {...otherProps} />;
}
