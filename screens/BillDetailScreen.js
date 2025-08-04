import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { loadBills } from '../utils/storage';
import { EventContext } from '../utils/EventContext';

export default function BillDetailScreen() {
  const { selectedEvent } = useContext(EventContext);
  const route = useRoute();
  const { billIndex } = route.params;

  const [bill, setBill] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const allBills = await loadBills(selectedEvent);
      setBill(allBills[billIndex]);
    };
    fetch();
  }, [selectedEvent]);

  if (!bill) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{bill.title}</Text>
        <Text style={styles.label}>💰 Amount: {bill.amount} {bill.currency}</Text>
        <Text style={styles.label}>🧍 Paid by: {bill.payer}</Text>
        <Text style={styles.label}>📅 Date: {bill.date}</Text>
        <Text style={styles.label}>👥 Participants:</Text>
        <Text style={styles.participants}>
          {bill.participants?.join(', ') || 'None'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100,
    backgroundColor: '#f7f7f7',
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#aaa',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    marginVertical: 6,
  },
  participants: {
    marginTop: 4,
    fontSize: 15,
    color: '#333',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});