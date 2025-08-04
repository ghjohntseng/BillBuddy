import AsyncStorage from '@react-native-async-storage/async-storage';

const BILLS_KEY = '@bills';
const PAYERS_KEY = '@payers';
const MEMBERS_KEY = '@allMembers';

//
// ---------------------- Bills ----------------------
//
export const loadBills = async () => {
  try {
    const stored = await AsyncStorage.getItem(BILLS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    const filtered = parsed.filter((b) => b && b.title); // 清除无效项
    if (filtered.length !== parsed.length) {
      await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(filtered));
    }
    return filtered;
  } catch (e) {
    console.error('❌ Failed to load bills:', e);
    return [];
  }
};

export const saveBill = async (bill, overwrite = false) => {
  try {
    if (overwrite && Array.isArray(bill)) {
      const filtered = bill.filter((b) => b && b.title);
      await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(filtered));
    } else if (bill) {
      const existing = await loadBills();
      const updated = [...existing, bill];
      await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save bill:', e);
  }
};

//
// ---------------------- Payers ----------------------
//
export const loadPayers = async () => {
  try {
    const stored = await AsyncStorage.getItem(PAYERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load payers:', e);
    return [];
  }
};

export const savePayer = async (payer) => {
  try {
    const existing = await loadPayers();
    if (!existing.includes(payer)) {
      const updated = [...existing, payer];
      await AsyncStorage.setItem(PAYERS_KEY, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save payer:', e);
  }
};

//
// ---------------------- Members ----------------------
//
export const loadMembers = async () => {
  try {
    const stored = await AsyncStorage.getItem(MEMBERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load members:', e);
    return [];
  }
};

export const saveMember = async (name) => {
  try {
    const existing = await loadMembers();
    if (!existing.includes(name)) {
      const updated = [...existing, name];
      await AsyncStorage.setItem(MEMBERS_KEY, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save member:', e);
  }
};

export const deleteMember = async (name) => {
  try {
    const existing = await loadMembers();
    const updated = existing.filter((m) => m !== name);
    await AsyncStorage.setItem(MEMBERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('❌ Failed to delete member:', e);
  }
};

//
// ---------------------- Utility ----------------------
//
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([BILLS_KEY, PAYERS_KEY, MEMBERS_KEY]);
  } catch (e) {
    console.error('❌ Failed to clear all data:', e);
  }
};