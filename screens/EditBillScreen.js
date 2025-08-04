
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';
import {
  loadBills,
  saveBill,
  savePayer,
  loadMembers,
} from '../utils/storage';

export default function EditBillScreen({ route, navigation }) {
  const { billIndex } = route.params;
  const [bills, setBills] = useState([]);
  const [bill, setBill] = useState(null);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [currencyItems, setCurrencyItems] = useState([
    { label: 'USD', value: 'USD' },
    { label: 'CAD', value: 'CAD' },
    { label: 'CNY', value: 'CNY' },
    { label: 'JPY', value: 'JPY' },
    { label: 'EUR', value: 'EUR' },
    { label: 'GBP', value: 'GBP' },
    { label: 'TWD', value: 'TWD' },
  ]);
  const [allMembers, setAllMembers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const loadedBills = await loadBills();
      const members = await loadMembers();
      const current = loadedBills[billIndex];
      setBills(loadedBills);
      setBill(current);
      setDate(new Date(current.date));
      setAllMembers(members);
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    const updatedBills = [...bills];
    updatedBills[billIndex] = {
      ...bill,
      date: date.toISOString().split('T')[0],
    };
    await saveBill(updatedBills[billIndex]);
    await savePayer(bill.payer);
    navigation.goBack();
  };

  if (!bill) return null;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={bill.title}
          onChangeText={(text) => setBill({ ...bill, title: text })}
        />

        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          value={String(bill.amount)}
          onChangeText={(text) => setBill({ ...bill, amount: parseFloat(text) })}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Date</Text>
        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={styles.dateBox}
        >
          <Text>{date.toISOString().split('T')[0]}</Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}

        <Text style={styles.label}>Currency</Text>
        <DropDownPicker
          open={currencyOpen}
          value={bill.currency}
          items={currencyItems}
          setOpen={setCurrencyOpen}
          setValue={(val) => setBill({ ...bill, currency: val })}
          setItems={setCurrencyItems}
          style={{ height: 40, marginBottom: currencyOpen ? 200 : 10 }}
          textStyle={{ fontSize: 14 }}
          dropDownContainerStyle={{ maxHeight: 140 }}
        />

        <Button title="💾 Save Changes" onPress={handleSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 5,
    marginBottom: 10,
  },
  dateBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
  },
});
