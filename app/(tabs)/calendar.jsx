import { View, Text } from 'react-native'
import React from 'react'
import Calendar from 'react-native-calendars'

const calendar = ({ history }) => {
    const moodColors = {
        '😄' : 'green',
        '😊' : 'blue', 
        '😐' : 'gray', 
        '😢' : 'yellow',
        '😠' : 'red'
    };
    const markedDates = {};
    history.forEach((entry) => {
        markedDates[entry.date] = {
            marked: true,
            dotColor: moodColors[entry.mood]
        };
    });
  return (
    <ThemedView>
      <Calendar
        markedDates={markedDates}
        onDayPress={(day) => {
            console.log('pressed ', day.dateString);
        }} 
      />
    </ThemedView>
  )
}

export default calendar