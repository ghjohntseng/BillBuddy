import React, { useState } from 'react';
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
import PayerInput from '../components/PayerInput';
import ParticipantInput from '../components/ParticipantInput';

export default function EditBillScreen({ route, navigation }) {
  const { bill, index } = route.params;

  const [currentBill, setCurrentBill] = useState(bill);
  const [date, setDate] = useState(new Date(bill.date));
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

  React.useEffect(() => {
    const fetch = async () => {
      const members = await loadMembers();
      setAllMembers(members);
    };
    fetch();
  }, []);

  const handleSave = async () => {
    const updatedBill = {
      ...currentBill,
      date: date.toISOString().split('T')[0],
    };

    const allBills = await loadBills();
    allBills[index] = updatedBill;

    await saveBill(updatedBill, true); // assumes overwrite mode
    await savePayer(updatedBill.payer);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={currentBill.title}
          onChangeText={(text) =>
            setCurrentBill({ ...currentBill, title: text })
          }
        />

        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          value={String(currentBill.amount)}
          onChangeText={(text) =>
            setCurrentBill({ ...currentBill, amount: parseFloat(text) || 0 })
          }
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
          value={currentBill.currency}
          items={currencyItems}
          setOpen={setCurrencyOpen}
          setValue={(val) =>
            setCurrentBill({ ...currentBill, currency: val() })
          }
          setItems={setCurrencyItems}
          style={{ height: 40, marginBottom: currencyOpen ? 200 : 10 }}
          textStyle={{ fontSize: 14 }}
          dropDownContainerStyle={{ maxHeight: 140 }}
        />

        <Text style={styles.label}>Payer</Text>
        <PayerInput
          payer={currentBill.payer}
          setPayer={(payer) => setCurrentBill({ ...currentBill, payer })}
          allMembers={allMembers}
        />

        <Text style={styles.label}>Participants</Text>
        <ParticipantInput
          participants={currentBill.participants}
          setParticipants={(list) =>
            setCurrentBill({ ...currentBill, participants: list })
          }
          allMembers={allMembers}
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