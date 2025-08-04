import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSelectedEventKey } from './EventContext';

// Helper to get scoped storage key
const getKey = (baseKey, selectedEvent) => `@${baseKey}_${selectedEvent}`;

// ---------- Bills ----------
export const saveBill = async (bill, selectedEvent, overwrite = false, index = -1) => {
  try {
    const key = getKey('bills', selectedEvent);
    let bills = await loadBills(selectedEvent);

    if (overwrite) {
      if (Array.isArray(bill)) {
        bills = bill;
      } else if (index >= 0) {
        bills[index] = bill;
      } else {
        console.warn('❗ overwrite=true but no array or index provided');
        return;
      }
    } else {
      if (bill) bills.push(bill);
    }

    await AsyncStorage.setItem(key, JSON.stringify(bills));
  } catch (e) {
    console.error('❌ Failed to save bill:', e);
  }
};

export const loadBills = async (selectedEvent) => {
  try {
    const key = getKey('bills', selectedEvent);
    const stored = await AsyncStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load bills:', e);
    return [];
  }
};

// ---------- Payers ----------
export const savePayer = async (payerName, selectedEvent) => {
  try {
    const key = getKey('payers', selectedEvent);
    const existing = await loadPayers(selectedEvent);
    if (!existing.includes(payerName)) {
      const updated = [...existing, payerName];
      await AsyncStorage.setItem(key, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save payer:', e);
  }
};

export const loadPayers = async (selectedEvent) => {
  try {
    const key = getKey('payers', selectedEvent);
    const stored = await AsyncStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load payers:', e);
    return [];
  }
};

// ---------- Members ----------
export const saveMember = async (memberName, selectedEvent) => {
  try {
    const key = getKey('allMembers', selectedEvent);
    const existing = await loadMembers(selectedEvent);
    if (!existing.includes(memberName)) {
      const updated = [...existing, memberName];
      await AsyncStorage.setItem(key, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save member:', e);
  }
};

export const loadMembers = async (selectedEvent) => {
  try {
    const key = getKey('allMembers', selectedEvent);
    const stored = await AsyncStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load members:', e);
    return [];
  }
};

export const deleteMember = async (memberName, selectedEvent) => {
  try {
    const key = getKey('allMembers', selectedEvent);
    const members = await loadMembers(selectedEvent);
    const updated = members.filter((m) => m !== memberName);
    await AsyncStorage.setItem(key, JSON.stringify(updated));
  } catch (e) {
    console.error('❌ Failed to delete member:', e);
  }
};

// ---------- Utility ----------
export const clearAllEventData = async (selectedEvent) => {
  try {
    const keys = ['bills', 'payers', 'allMembers'].map((k) => getKey(k, selectedEvent));
    await AsyncStorage.multiRemove(keys);
  } catch (e) {
    console.error('❌ Failed to clear event data:', e);
  }
};