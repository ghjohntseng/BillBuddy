import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';
import { useFocusEffect } from '@react-navigation/native';

import {
  saveBill,
  loadPayers,
  savePayer,
  loadMembers,
} from '../utils/storage';
import ParticipantInput from '../components/ParticipantInput';

export default function AddBillScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [payer, setPayer] = useState('');
  const [participants, setParticipants] = useState([]);

  const [currency, setCurrency] = useState('USD');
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

  const [payerOpen, setPayerOpen] = useState(false);
  const [payerItems, setPayerItems] = useState([]);

  const [allMembers, setAllMembers] = useState([]);

  const loadData = async () => {
    const members = await loadMembers();
    const payers = await loadPayers();
    setAllMembers(members);
    setPayerItems(members.map((m) => ({ label: m, value: m })));
  };

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleSave = async () => {
    if (!title || !amount || !payer || participants.length === 0) {
      alert('Please fill in all fields');
      return;
    }

    const bill = {
      title,
      amount: parseFloat(amount),
      currency,
      payer,
      participants,
      date: date.toISOString().split('T')[0],
    };

    await saveBill(bill);
    await savePayer(payer);
    setTitle('');
    setAmount('');
    setCurrency('USD');
    setPayer('');
    setParticipants([]);
    setDate(new Date());
    alert('✅ Bill saved!');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Airbnb"
        />

        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="$"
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

        <View style={{ zIndex: 2000 }}>
          <Text style={styles.label}>Currency</Text>
          <DropDownPicker
            open={currencyOpen}
            value={currency}
            items={currencyItems}
            setOpen={setCurrencyOpen}
            setValue={setCurrency}
            setItems={setCurrencyItems}
            placeholder="Select currency"
            listMode="SCROLLVIEW"
            scrollViewProps={{ nestedScrollEnabled: true }}
            style={{ height: 40, marginBottom: currencyOpen ? 200 : 10 }}
            dropDownContainerStyle={{ maxHeight: 180, zIndex: 2000 }}
            textStyle={{ fontSize: 14 }}
          />
        </View>

        <View style={{ zIndex: 1000 }}>
          <Text style={styles.label}>Payer</Text>
          <DropDownPicker
            open={payerOpen}
            value={payer}
            items={payerItems}
            setOpen={setPayerOpen}
            setValue={setPayer}
            setItems={setPayerItems}
            placeholder="Select payer"
            listMode="SCROLLVIEW"
            scrollViewProps={{ nestedScrollEnabled: true }}
            style={{ height: 40, marginBottom: payerOpen ? 200 : 10 }}
            dropDownContainerStyle={{ maxHeight: 180, zIndex: 1000 }}
            textStyle={{ fontSize: 14 }}
          />
        </View>

        <Text style={styles.label}>Participants</Text>
        <ParticipantInput
          participants={participants}
          setParticipants={setParticipants}
          allMembers={allMembers}
        />

        <Button title="➕ Save Bill" onPress={handleSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 100 },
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