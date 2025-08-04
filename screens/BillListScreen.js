// screens/BillListScreen.js
import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { loadBills, saveBill } from '../utils/storage';
import { Ionicons } from '@expo/vector-icons';
import { EventContext } from '../utils/EventContext';

export default function BillListScreen() {
  const { selectedEvent } = useContext(EventContext);
  const [bills, setBills] = useState([]);
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  useEffect(() => {
    if (isFocused && selectedEvent) {
      fetchBills();
    }
  }, [isFocused, selectedEvent]);

  const fetchBills = async () => {
    const stored = await loadBills(selectedEvent);
    setBills(Array.isArray(stored) ? stored : []);
  };

  const deleteBill = (index) => {
    Alert.alert('Delete Bill', 'Are you sure you want to delete this bill?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = [...bills];
          updated.splice(index, 1);
          await saveBill(updated, selectedEvent, true); // full overwrite
          setBills(updated);
        },
      },
    ]);
  };

  const renderItem = ({ item, index }) => {
    if (!item || !item.title) return null;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('EditBill', { billIndex: index })}
      >
        <View style={styles.row}>
          <Text style={styles.title}>
            {item.title || 'Untitled'} ({item.currency || '-'})
          </Text>
          <View style={styles.dateRow}>
            <Text style={styles.date}>{item.date || '-'}</Text>
            <TouchableOpacity onPress={() => deleteBill(index)}>
              <Ionicons name="trash-outline" size={20} color="gray" />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.line2}>💰 {item.amount} | 🧍 {item.payer}</Text>
        <Text style={styles.line3}>👥 {item.participants?.join(', ') || 'None'}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📋 All Bills</Text>
      {bills.length === 0 ? (
        <Text style={styles.empty}>No bills yet for this event.</Text>
      ) : (
        <FlatList
          data={bills}
          keyExtractor={(_, idx) => idx.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  empty: { fontSize: 16, color: '#999', marginTop: 30, textAlign: 'center' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#ccc',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 17, fontWeight: 'bold' },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  date: { color: 'gray', fontSize: 14 },
  line2: { marginTop: 4, fontSize: 15 },
  line3: { marginTop: 4, fontSize: 14, color: '#333' },
});