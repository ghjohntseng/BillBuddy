import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { saveBill, loadPayers, savePayer } from '../utils/storage';
import PayerInput from '../components/PayerInput';
import ParticipantInput from '../components/ParticipantInput';

const currencyOptions = ['USD', 'CAD', 'CNY', 'JPY', 'EUR', 'GBP', 'TWD'];

export default function AddBillScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [payer, setPayer] = useState('');
  const [participants, setParticipants] = useState([]);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [existingPayers, setExistingPayers] = useState([]);

  useEffect(() => {
    loadPayers().then(setExistingPayers);
  }, []);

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
    <View style={styles.container}>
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

      <Text style={styles.label}>Currency</Text>
      <View style={styles.pickerBox}>
        <Picker selectedValue={currency} onValueChange={setCurrency}>
          {currencyOptions.map((cur) => (
            <Picker.Item key={cur} label={cur} value={cur} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Payer</Text>
      <PayerInput
        payer={payer}
        setPayer={setPayer}
        existingPayers={existingPayers}
      />

      <Text style={styles.label}>Participants</Text>
      <ParticipantInput
        participants={participants}
        setParticipants={setParticipants}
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

      <Button title="➕ Save Bill" onPress={handleSave} />
    </View>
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
  pickerBox: {
    borderWidth: 1,
    borderColor: '#ccc',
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