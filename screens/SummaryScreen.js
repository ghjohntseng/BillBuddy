// screens/SummaryScreen.js

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { summarizeByCurrency } from '../utils/settle';
import { loadBills } from '../utils/storage';
import { useEvent } from '../utils/EventContext';

export default function SummaryScreen() {
  const [summary, setSummary] = useState({});
  const { selectedEvent } = useEvent();

  const calculateSummary = async () => {
    if (!selectedEvent) return;
    const bills = await loadBills(selectedEvent);
    const result = summarizeByCurrency(bills);
    setSummary(result);
  };

  useEffect(() => {
    calculateSummary();
  }, [selectedEvent]);

  return (
    <View style={styles.container}>
      <Button title="🔄 Recalculate" onPress={calculateSummary} />

      {Object.keys(summary).map(currency => (
        <View key={currency} style={styles.block}>
          <Text style={styles.title}>Summary for {currency}</Text>
          <FlatList
            data={summary[currency]}
            keyExtractor={(item) => item.name + currency}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.item,
                  item.balance > 0
                    ? styles.positive
                    : item.balance < 0
                    ? styles.negative
                    : null
                ]}
              >
                <Text>{item.message}</Text>
              </View>
            )}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  block: {
    marginTop: 20
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8
  },
  item: {
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#eee'
  },
  positive: {
    backgroundColor: '#c6efce'
  },
  negative: {
    backgroundColor: '#ffc7ce'
  }
});