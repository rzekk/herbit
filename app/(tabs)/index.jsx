import { CalendarScreen } from '@/components/CalendarScreen';
import { MoodContext } from "@/components/MoodContext";
import { ThemeContext } from '@/components/ThemeContext';
import { ThemedSectionView } from "@/components/ThemedSectionView";
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import React, { useContext, useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// Емодзі-настрої
const moods = ['😄', '😊', '😐', '😢', '😠'];


export default function App() {
  const { theme } = useContext(ThemeContext);
  const {selectedMood, setSelectedMood} = useContext(MoodContext);
  const { comment, setComment } = useContext(MoodContext);
  const { saveMood } = useContext(MoodContext);
  const { history } = useContext(MoodContext);
  const [text, setText] = useState("");

  const handleSubmit = () => {
    Keyboard.dismiss();
    saveMood(selectedMood);
    setText(""); 
  }

  const router = useRouter();

  

  return (
    <ThemedView style={styles.body}>
      <ThemedView style={styles.container}>
        <ThemedText type='title' style={styles.title}>How are you feeling today?</ThemedText>


        <ThemedSectionView style={styles.moodContainer}>
          <View style={styles.moodButtonContainer}>
            {moods.map((mood) => (
              <TouchableOpacity
                key={mood}
                style={[
                  styles.moodButton,
                  selectedMood === mood && styles.moodSelected,
                ]}
                onPress={() => setSelectedMood(mood)}
              >
                <ThemedText style={styles.mood}>{mood}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.commentContainer}>
            <ThemedText style={styles.placeholder}>Add a comment</ThemedText>
            <TextInput 
              style=
                {[styles.commentInput, {
                  color: Colors[theme ?? "light"].text, 
                  borderColor: Colors[theme ?? "light"].text,
                  backgroundColor: theme === 'light' ? '#dfdfdfff' : '#2f2f2bff',
                } ]}
              placeholder="Comment"
              placeholderTextColor={Colors[theme ?? "light"].placeholderText}
              autoComplete='off'
              onChangeText={(text) => {
                setComment(text);
                setText(text);
              }}
              value={text}
            />
          </View>
        

          <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
            <ThemedText style={styles.saveButtonText}>Save my mood</ThemedText>
          </TouchableOpacity>
        </ThemedSectionView>

        <ThemedView style={styles.calendar}>
          <CalendarScreen />
        </ThemedView>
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
    maxWidth: 425,
    marginTop: 0,
    margin: 'auto',
    minHeight: "1vh",
    padding: 20,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  moodContainer: {
    borderRadius: 10,
    paddingTop: 20,
    marginBottom: 50,
    shadowColor: 'rgba(0,0,0,0.57)',
    shadowOffset: {
      width: 8,
      height: 9,
    },
    shadowOpacity: 0.57,  // прозорість
    shadowRadius: 11,     // розмиття
    elevation: 11,        // Android (чим більше, тим сильніша тінь)
  },
  moodButtonContainer: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  moodButton: {
    padding: 10,
    borderRadius: 10,
    
  },
  moodSelected: {
    backgroundColor: '#BEE3F8',
  },
  mood: {
    fontSize: 22,
  },
  commentContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  placeholder: {
    paddingHorizontal: 10,
    fontSize: 14,
  },
  commentInput: {
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Rubik',
  },
  saveButton: {
    backgroundColor: '#4299E1',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
    maxWidth: 700,
    margin: 'auto',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  historyItem: {
    fontSize: 16,
    marginBottom: 5,
  },
  calendar: {
    borderRadius: 10,
    shadowColor: 'rgba(0,0,0,0.57)',
    shadowOffset: {
      width: 8,
      height: 9,
    },
    shadowOpacity: 0.57,  // прозорість
    shadowRadius: 11,     // розмиття
    elevation: 11,        // Android (чим більше, тим сильніша тінь)
  }
});