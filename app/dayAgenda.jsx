import { MoodContext } from '@/components/MoodContext'
import { ThemedText } from '@/components/ThemedText'
import { ThemedView } from '@/components/ThemedView'
import { useFocusEffect } from '@react-navigation/native'
import { useLocalSearchParams } from 'expo-router'
import { useCallback, useContext } from 'react'
import { StyleSheet, View } from 'react-native'




const DayAgenda = () => {
    const monthsStr = {
      '01' : "January",
      '02' : "February",
      '03' : "March",
      '04' : "April",
      '05' : "May",
      '06' : "June",
      '07' : "July",
      '08' : "August",
      '09' : "September",
      '10' : "October",
      '11' : "November",
      '12' : "December"
    }
    const { history, loadHistory } = useContext(MoodContext);

    useFocusEffect(
      useCallback(() => {
        loadHistory();
      }, [])
    );

    const { date } = useLocalSearchParams();
    const dateEntry = history.find(entry => entry.date === date);
    const dateArray = date.split('-');
    const day = dateArray[2];
    const month = monthsStr[dateArray[1]];
    return (
      <ThemedView style={styles.container}>
        <View style={styles.hero}>
          <ThemedText style={styles.heroDate}>{day}</ThemedText>
          <ThemedText style={styles.heroSubtitle}>{month}</ThemedText>
        </View>

        {/* Секція з настроєм */}
        {dateEntry?.moods.map((m, i) => (
          <ThemedText key={i}>{m.time}: {m.mood} - {m.comment}</ThemedText>
        ))}
        
    </ThemedView>
    )
}

export default DayAgenda

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: "1vh",
  },
  hero: {
    backgroundColor: '#152938ff',
    paddingVertical: 120,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  heroDate: {
    fontSize: 72,
    lineHeight: 80,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 32,
  },
  heroSubtitle: {
    lineHeight: 40,
    fontSize: 28,
    color: '#e6f0fa',
  },
  moodSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  moodLabel: {
    fontSize: 20,
    color: '#333',
    marginBottom: 10,
  },
  moodEmoji: {
    fontSize: 60,
    lineHeight: 70,
    textAlign: 'center',
  },
});