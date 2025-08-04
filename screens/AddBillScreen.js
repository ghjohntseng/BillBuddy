import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { saveBill } from '../utils/storage';

const defaultPeople = ['John', 'Wayne', 'ZSH'];

export default function AddBillScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [payer, setPayer] = useState('');
  const [participants, setParticipants] = useState([]);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const toggleParticipant = (name) => {
    if (participants.includes(name)) {
      setParticipants(participants.filter(p => p !== name));
    } else {
      setParticipants([...participants, name]);
    }
  };

  const handleSubmit = async () => {
    const bill = {
      title,
      amount: parseFloat(amount),
      currency,
      payer,
      participants,
      date: date.toISOString().split('T')[0]
    };

    try {
      await saveBill(bill);
      alert('✅ Bill saved!');
      setTitle('');
      setAmount('');
      setCurrency('USD');
      setPayer('');
      setParticipants([]);
      setDate(new Date());
    } catch (e) {
      alert('❌ Failed to save');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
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
        placeholder="$"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Currency</Text>
      <TextInput
        style={styles.input}
        value={currency}
        onChangeText={setCurrency}
        placeholder="USD/CAD/CNY"
      />

      <Text style={styles.label}>Payer</Text>
      <TextInput
        style={styles.input}
        value={payer}
        onChangeText={setPayer}
        placeholder="e.g. John"
      />

      <Text style={styles.label}>Participants</Text>
      <View style={styles.participantsBox}>
        {defaultPeople.map(name => (
          <TouchableOpacity
            key={name}
            onPress={() => toggleParticipant(name)}
            style={[styles.person, participants.includes(name) && styles.selected]}
          >
            <Text>{name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Date</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowDatePicker(true)}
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

      <Button title="➕ Save Bill" onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginTop: 4
  },
  participantsBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 10
  },
  person: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8
  },
  selected: {
    backgroundColor: '#cde'
  }
});