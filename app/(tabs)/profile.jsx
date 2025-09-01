import { MoodContext } from "@/components/MoodContext";
import { ThemeContext } from "@/components/ThemeContext";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { RadioButton } from 'react-native-paper';



export default function ProfileScreen() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { history } = useContext(MoodContext);

  const router = useRouter();

  const buttonStyle = [
    styles.button,
    {
      borderColor: Colors[theme ?? 'light'].buttonOutline,
      backgroundColor: Colors[theme ?? 'light'].button,
    }
  ];
  const logoutButtonStyle = [
    styles.button,
    styles.logoutButton,
    { 
      borderColor: Colors[theme ?? 'light'].buttonOutline,
      backgroundColor: Colors[theme ?? 'light'].button,
    }
  ];

  return (
    <ThemedView style={styles.body}>
        <ThemedView style={styles.container}>
        {/* Аватар + Ім'я */}
        <View style={styles.header}>
            <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }} // випадковий аватар
            style={styles.avatar}
            />
            <ThemedText style={styles.name}>Roman Yarema</ThemedText>
            <ThemedText style={styles.email}>roman.yarema@gmail.com</ThemedText>
        </View>

        {/* Статистика */}
        <View style={styles.statsContainer}>
            <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>{history.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Days tracked</ThemedText>
            </View>
            <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>😊</ThemedText>
            <ThemedText style={styles.statLabel}>Most common mood</ThemedText>
            </View>
        </View>

        {/* Кнопки */}
        <View style={styles.buttonsContainer}>
            <TouchableOpacity style={[buttonStyle, styles.topButton]} onPress={() => { router.push({ pathname: '/editprofile' })}}>
            <ThemedText style={styles.buttonText}>Edit Profile</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={[logoutButtonStyle, styles.bottomButton]}>
            <ThemedText style={[styles.buttonText, {color: "#E53E3E",}]}>Log out</ThemedText>
            </TouchableOpacity>
        </View>


        <View style={styles.buttonsContainer}>
          <RadioButton.Group
            onValueChange={(value) => toggleTheme(value)}
            value={theme}
          >
            <TouchableOpacity
              style={[styles.option, buttonStyle, styles.topButton]}
              onPress={() => toggleTheme("light")} // ✅ натискання на всю область
              activeOpacity={0.7}
            >
              <ThemedText style={styles.buttonText}>Light</ThemedText>
              <RadioButton value="light" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.option, buttonStyle, styles.bottomButton]}
              onPress={() => toggleTheme("dark")} // ✅ натискання на всю область
              activeOpacity={0.7}
            >
              <ThemedText style={styles.buttonText}>Dark</ThemedText>
              <RadioButton value="dark" />
            </TouchableOpacity>
          </RadioButton.Group>
        </View>
        </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  body: {
    minHeight: '1vh',
    flex: 1,
    fontFamily: 'Rubik',
  },
  container: {
    width: '90%',
    flex: 1,
    alignItems: "center",
    margin: 'auto',
    maxWidth: 425,
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: "gray",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 30,
  },
  statBox: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: "gray",
  },
  buttonsContainer: {
    width: "100%",
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  button: {
    borderWidth: 1,
    padding: 15,
  },
  topButton: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  bottomButton: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  logoutButton: {
    color: "#E53E3E",
  },
  buttonText: {
    fontSize: 16,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionText: {
    fontSize: 16,
  },
});
