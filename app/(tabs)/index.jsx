import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Емодзі-настрої
const moods = ['😄', '😊', '😐', '😢', '😠'];

export default function App({ history, setHistory }) {
  const [selectedMood, setSelectedMood] = useState(null);
  

  useEffect(() => {
    loadHistory();
  }, []);

  const saveMood = async () => {
    if (!selectedMood) return;
    const today = new Date().toISOString().split('T')[0];
    const newEntry = { date: today, mood: selectedMood };

    const updatedHistory = [newEntry, ...history.filter(e => e.date !== today)];
    setHistory(updatedHistory);
    await AsyncStorage.setItem('moodHistory', JSON.stringify(updatedHistory));
    setSelectedMood(null);
  };

  const loadHistory = async () => {
    const stored = await AsyncStorage.getItem('moodHistory');
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Мій настрій сьогодні</ThemedText>

      <View style={styles.moodContainer}>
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

      <TouchableOpacity style={styles.saveButton} onPress={saveMood}>
        <ThemedText style={styles.saveButtonText}>Зберегти настрій</ThemedText>
      </TouchableOpacity>

      <ThemedText style={styles.historyTitle}>Історія настрою</ThemedText>
      <FlatList
        data={history}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => (
          <ThemedText style={styles.historyItem}>
            {item.date}: {item.mood}
          </ThemedText>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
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
  saveButton: {
    backgroundColor: '#4299E1',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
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
});