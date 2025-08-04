// screens/BillListScreen.js

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert
} from 'react-native';
import { loadBills } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'BILLBUDDY_BILLS';

export default function BillListScreen() {
  const [bills, setBills] = useState([]);

  const fetchData = async () => {
    const loaded = await loadBills();
    setBills(loaded.reverse());
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteBill = (index) => {
    Alert.alert('Delete Bill', 'Are you sure you want to delete this bill?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const current = await loadBills();
          current.splice(current.length - 1 - index, 1); // reverse order
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
          fetchData();
        }
      }
    ]);
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.billItem}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title} ({item.currency})</Text>
        <Text style={styles.meta}>💰 {item.amount} | 🧍 {item.payer}</Text>
        <Text style={styles.meta}>👥 {item.participants?.join(', ')} | 📅 {item.date}</Text>
      </View>
      <TouchableOpacity onPress={() => deleteBill(index)}>
        <Text style={styles.delete}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📋 All Bills</Text>
      <FlatList
        data={bills}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12
  },
  billItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f3f3f3',
    borderRadius: 8,
    marginBottom: 10
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  meta: {
    fontSize: 13,
    color: '#555'
  },
  delete: {
    fontSize: 20,
    color: 'red',
    marginLeft: 12
  }
});