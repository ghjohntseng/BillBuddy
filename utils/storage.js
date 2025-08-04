// utils/storage.js

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'BILLBUDDY_BILLS';

export const loadBills = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Failed to load bills', e);
    return [];
  }
};

export const saveBill = async (bill) => {
  try {
    const current = await loadBills();
    current.push(bill);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error('Failed to save bill', e);
  }
};

export const deleteBill = async (index) => {
  try {
    const current = await loadBills();
    current.splice(index, 1);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error('Failed to delete bill', e);
  }
};
