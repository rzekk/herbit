import { MoodContext } from '@/components/MoodContext';
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { useContext, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { ThemeContext } from './ThemeContext';



export const CalendarScreen = ({ style }) => {
    const { theme } = useContext(ThemeContext);
    const themeColors = Colors[theme ?? 'light'];

    const router = useRouter();

    const { history } = useContext(MoodContext);
    const moodColors = {
        '😄' : 'green',
        '😊' : 'blue', 
        '😐' : 'gray', 
        '😢' : 'yellow',
        '😠' : 'red'
    };
    const markedDates = useMemo(() => {
      const dates = {};
      if (history && history.length > 0) {
        history.forEach((entry) => {
          dates[entry.date] = {
            customStyles: {
              container: {
                backgroundColor: moodColors[entry.moods[0].mood]
              },
              text: {
                color: 'white',
              }
            }
          };
        });
      }
      return dates;
    }, [history]);
  return (
    <View>
      <Calendar
        key={theme}
        markingType='custom'
        style={[styles.calendar, style]}
        theme={{
          calendarBackground: themeColors.sectionColor,
          textSectionTitleColor: themeColors.text,
          dayTextColor: themeColors.text,
          monthTextColor: themeColors.text,
          arrowColor: themeColors.tint,
          todayTextColor: themeColors.tint,
          textDayFontFamily: 'Rubik',
          textMonthFontFamily: 'Rubik',
          textDayHeaderFontFamily: 'Rubik'
        }}
        markedDates={markedDates}
        onDayPress={(day) => {
            router.push({ pathname: '/dayAgenda', params: { date: day.dateString } })
        }} 
        showSixWeeks={true}
        firstDay={1}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  calendar: {
    borderRadius: 10,
  }
})

export default CalendarScreen;