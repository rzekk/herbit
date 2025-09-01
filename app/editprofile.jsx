import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import React, { useState } from "react";
import {
    Image,
    StyleSheet,
    TextInput,
    TouchableOpacity
} from "react-native";

export default function EditProfileScreen() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [bio, setBio] = useState("Music lover, traveler, and coffee addict.");

  const handleSave = () => {
    console.log("Updated profile:", { name, email, bio });
    alert("Profile updated!");
  };

  return (
    <ThemedScrollView contentContainerStyle={styles.container}>
      {/* Аватар */}
      <ThemedView style={styles.avatarContainer}>
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=12",
          }}
          style={styles.avatar}
        />
        <TouchableOpacity style={styles.changePhotoButton}>
          <ThemedText style={styles.changePhotoText}>Change Photo</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* Ім'я */}
      <ThemedView style={styles.inputGroup}>
        <ThemedText style={styles.label}>Name</ThemedText>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </ThemedView>

      {/* Email */}
      <ThemedView style={styles.inputGroup}>
        <ThemedText style={styles.label}>Email</ThemedText>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
      </ThemedView>

      {/* Біографія */}
      <ThemedView style={styles.inputGroup}>
        <ThemedText style={styles.label}>Bio</ThemedText>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
        />
      </ThemedView>

      {/* Кнопка Збереження */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <ThemedText style={styles.saveButtonText}>Save Changes</ThemedText>
      </TouchableOpacity>
    </ThemedScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  changePhotoButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#e0e0e0",
  },
  changePhotoText: {
    fontSize: 14,
    color: "#333",
  },
  inputGroup: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "#1E88E5",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});