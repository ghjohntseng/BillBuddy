// screens/BillListScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { loadBills, saveBill } from '../utils/storage';
import { Ionicons } from '@expo/vector-icons';

export default function BillListScreen() {
  const [bills, setBills] = useState([]);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    const fetch = async () => {
      const loaded = await loadBills();
      setBills(loaded);
    };
    if (isFocused) fetch();
  }, [isFocused]);

  const handleDelete = (index) => {
    Alert.alert('Delete Bill', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = [...bills];
          updated.splice(index, 1);
          setBills(updated);
          await saveBill(null, updated); // assumes saveBill(null, arr) saves full list
        },
      },
    ]);
  };

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('EditBill', { bill: item, index })}
      style={styles.card}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title}>{item.title} ({item.currency})</Text>
        <View style={styles.dateContainer}>
          <Text style={styles.date}>{item.date}</Text>
          <TouchableOpacity onPress={() => handleDelete(index)}>
            <Ionicons name="trash-outline" size={20} color="gray" style={{ marginLeft: 10, marginTop: 2 }} />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.detail}>💰 {item.amount}  |  🧍 {item.payer}</Text>
      <Text style={styles.detail}>👥 {item.participants.join(', ')}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📋 All Bills</Text>
      <FlatList
        data={bills}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  dateContainer: { flexDirection: 'row', alignItems: 'center' },
  date: { fontSize: 14, color: '#555' },
  detail: {
    fontSize: 15,
    marginTop: 6,
    color: '#333',
  },
});