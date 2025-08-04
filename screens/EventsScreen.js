import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEvent } from '../utils/EventContext'; // ✅ 引入全局上下文

const EVENTS_KEY = '@events';

export default function EventsScreen() {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState('');
  const navigation = useNavigation();

  const { setSelectedEvent } = useEvent(); // ✅ 使用 context 提供的 setter

  useEffect(() => {
    const loadEvents = async () => {
      const stored = await AsyncStorage.getItem(EVENTS_KEY);
      if (stored) setEvents(JSON.parse(stored));
    };
    loadEvents();
  }, []);

  const saveEvents = async (updated) => {
    setEvents(updated);
    await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(updated));
  };

  const handleAdd = async () => {
    if (!newEvent.trim()) return;
    const updated = [...events, newEvent.trim()];
    await saveEvents(updated);
    setNewEvent('');
  };

  const handleDelete = (index) => {
    Alert.alert('Delete Event', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = [...events];
          updated.splice(index, 1);
          await saveEvents(updated);
        },
      },
    ]);
  };

  const handleSelectEvent = (eventName) => {
    setSelectedEvent(eventName); // ✅ 存入 context
    navigation.navigate('Home'); // ✅ 不再传参
  };

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => handleSelectEvent(item)}
    >
      <Text style={styles.eventText}>{item}</Text>
      <TouchableOpacity onPress={() => handleDelete(index)}>
        <Ionicons name="trash-outline" size={20} color="gray" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📂 Manage Events</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="e.g. Japan Trip"
          value={newEvent}
          onChangeText={setNewEvent}
        />
        <TouchableOpacity onPress={handleAdd} style={styles.addButton}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={events}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  inputRow: { flexDirection: 'row', marginBottom: 16 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: 'white',
  },
  addButton: {
    backgroundColor: '#007AFF',
    marginLeft: 8,
    padding: 10,
    borderRadius: 8,
    justifyContent: 'center',
  },
  eventCard: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },
  eventText: { fontSize: 16 },
});