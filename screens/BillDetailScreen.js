import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function BillDetailScreen({ route, navigation }) {
  const { bill } = route.params;

  if (!bill) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>⚠️ 无账单数据</Text>
        <Button title="⬅ Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{bill.title}</Text>
      <Text style={styles.info}>💰 金额: {bill.amount} {bill.currency}</Text>
      <Text style={styles.info}>🧍 付款人: {bill.payer}</Text>
      <Text style={styles.info}>👥 参与人: {bill.participants?.join(', ')}</Text>
      <Text style={styles.info}>📅 日期: {bill.date}</Text>
      <View style={{ marginTop: 20 }}>
        <Button title="⬅ 返回" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
  },
  error: {
    fontSize: 18,
    color: 'red',
    marginBottom: 20,
  }
});