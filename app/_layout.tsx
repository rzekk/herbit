import MoodProvider from "@/components/MoodContext";
import { DarkTheme, DefaultTheme, ThemeProvider as NavThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { ThemeContext, ThemeProvider } from "@/components/ThemeContext"; // ✅ новий ThemeContext
import { useContext } from "react";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <MoodProvider>
        <RootNavigator />
      </MoodProvider>
    </ThemeProvider>
  );
}

function RootNavigator() {
  const { theme } = useContext(ThemeContext); // ✅ тепер беремо тему з контексту

  const [loaded] = useFonts({
    Rubik: require("../assets/fonts/Rubik-VariableFont_wght.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <NavThemeProvider value={theme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="dayAgenda" options={{ title: "Agenda" }} />
        <Stack.Screen name="editprofile" options={{ title: "Edit Profile" }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </NavThemeProvider>
  );
}
