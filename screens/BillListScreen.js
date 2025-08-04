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
import { Ionicons } from '@expo/vector-icons';
import { loadBills, saveBill } from '../utils/storage';

export default function BillListScreen() {
  const [bills, setBills] = useState([]);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const fetchBills = async () => {
    const loaded = await loadBills();
    setBills(loaded);
  };

  useEffect(() => {
    if (isFocused) fetchBills();
  }, [isFocused]);

  const handleDelete = (index) => {
    Alert.alert('Delete Bill', 'Are you sure you want to delete this bill?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = [...bills];
          updated.splice(index, 1);
          await saveBill(updated, true);  // ✅ overwrite entire list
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
        {/* 第一行 */}
        <View style={styles.rowBetween}>
          <Text style={styles.title}>{item.title} ({item.currency})</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        {/* 第二行 */}
        <View style={styles.rowBetween}>
          <Text style={styles.detail}>💰 {item.amount} | 🧍 {item.payer}</Text>
          <TouchableOpacity onPress={() => handleDelete(index)}>
            <Ionicons name="trash-outline" size={20} color="gray" />
          </TouchableOpacity>
        </View>

        {/* 第三行 */}
        <Text style={styles.detail}>👥 {item.participants?.join(', ')}</Text>
      </TouchableOpacity>
    );
  };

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
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  date: { fontSize: 14, color: '#888' },
  detail: { marginTop: 4, fontSize: 15, color: '#333' },
});