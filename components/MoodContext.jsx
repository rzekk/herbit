import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useEffect, useState } from 'react';

export const MoodContext = createContext();

const MoodProvider = ({ children }) => {
    const [history, setHistory] = useState([]);
    const [selectedMood, setSelectedMood] = useState(null);
    const [comment, setComment] = useState("");
    

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        const stored = await AsyncStorage.getItem('moodHistory');
        if (stored) {
            setHistory(JSON.parse(stored));
        }
    };

    const saveMood = async (selectedMood) => {
        try {
            if (!selectedMood) return;

            const now = new Date();
            const today = now.toISOString().split("T")[0]; // "2025-07-15"
            const currentTime = now.toTimeString().slice(0, 5); // "HH:MM"

            const newEntry = { time: currentTime, mood: selectedMood, comment: comment };

            // Чи вже є запис для сьогоднішньої дати
            const existingDateEntry = history.find(entry => entry.date === today);

            let updatedHistory;

            if (existingDateEntry) {
            // Додаємо новий запис у масив moods
            updatedHistory = history.map(entry =>
                entry.date === today
                ? { ...entry, moods: [newEntry, ...entry.moods] }
                : entry
            );
            } else {
            // Додаємо новий день
            updatedHistory = [
                { date: today, moods: [newEntry] },
                ...history
            ];
            }

            setHistory(updatedHistory);
            await AsyncStorage.setItem("moodHistory", JSON.stringify(updatedHistory));

            setSelectedMood(null);
            setComment("");

            console.log("Mood saved:", updatedHistory);
        } catch (err) {
            console.error("Failed to save mood:", err);
        }
    };

    return (
        <MoodContext.Provider value={{history, saveMood, selectedMood, setSelectedMood, comment, setComment, loadHistory}}>
            { children }
        </MoodContext.Provider>
    );
}

export default MoodProvider;