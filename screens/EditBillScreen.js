// screens/EditBillScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Button,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';
import ParticipantInput from '../components/ParticipantInput';
import {
  loadBills,
  saveBill,
  savePayer,
  loadMembers,
  loadPayers,
} from '../utils/storage';
import { useEvent } from '../utils/EventContext';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export default function EditBillScreen({ route, navigation }) {
  const { billIndex } = route.params;
  const { selectedEvent } = useEvent();

  const [bills, setBills] = useState([]);
  const [currentBill, setCurrentBill] = useState(null);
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

  const [payerOpen, setPayerOpen] = useState(false);
  const [payerItems, setPayerItems] = useState([]);
  const [allMembers, setAllMembers] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const loadedBills = await loadBills(selectedEvent);
      const members = await loadMembers(selectedEvent);
      const payers = await loadPayers(selectedEvent);
      const bill = loadedBills[billIndex];

      setBills(loadedBills);
      setCurrentBill(bill);
      setDate(new Date(bill?.date || new Date()));
      setAllMembers(members);
      setPayerItems(payers.map(p => ({ label: p, value: p })));
    };
    fetch();
  }, [selectedEvent]);

  const handleSave = async () => {
    const updatedBills = [...bills];
    updatedBills[billIndex] = {
      ...currentBill,
      date: date.toISOString().split('T')[0],
    };
    await saveBill(updatedBills, selectedEvent, true);
    await savePayer(currentBill.payer, selectedEvent);
    navigation.goBack();
  };

  if (!currentBill) return null;

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        value={currentBill.title}
        onChangeText={(text) =>
          setCurrentBill((prev) => ({ ...prev, title: text }))
        }
      />

      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        value={String(currentBill.amount)}
        onChangeText={(text) =>
          setCurrentBill((prev) => ({ ...prev, amount: parseFloat(text) }))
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

      <View style={{ zIndex: 1000 }}>
        <Text style={styles.label}>Currency</Text>
        <DropDownPicker
          open={currencyOpen}
          value={currentBill.currency}
          items={currencyItems}
          setOpen={setCurrencyOpen}
          setValue={(val) =>
            setCurrentBill((prev) => ({ ...prev, currency: val() }))
          }
          setItems={setCurrencyItems}
          style={{ height: 40, marginBottom: currencyOpen ? 200 : 10 }}
          textStyle={{ fontSize: 14 }}
          dropDownContainerStyle={{ maxHeight: 140, zIndex: 1000 }}
          zIndex={1000}
          listMode="SCROLLVIEW"
        />
      </View>

      <View style={{ zIndex: 999 }}>
        <Text style={styles.label}>Payer</Text>
        <DropDownPicker
          open={payerOpen}
          value={currentBill.payer}
          items={payerItems}
          setOpen={setPayerOpen}
          setValue={(val) =>
            setCurrentBill((prev) => ({ ...prev, payer: val() }))
          }
          setItems={setPayerItems}
          style={{ height: 40, marginBottom: payerOpen ? 200 : 10 }}
          textStyle={{ fontSize: 14 }}
          dropDownContainerStyle={{ maxHeight: 140, zIndex: 999 }}
          zIndex={999}
          listMode="SCROLLVIEW"
        />
      </View>

      <Text style={styles.label}>Participants</Text>
      <ParticipantInput
        participants={currentBill.participants}
        setParticipants={(participants) =>
          setCurrentBill((prev) => ({ ...prev, participants }))
        }
        allMembers={allMembers}
      />

      <Button title="💾 Save Changes" onPress={handleSave} />
    </KeyboardAwareScrollView>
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