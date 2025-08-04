import AsyncStorage from '@react-native-async-storage/async-storage';

const BILLS_KEY = '@bills';
const PAYERS_KEY = '@payers';
const MEMBERS_KEY = '@allMembers';

// ----------------- Bills -----------------

// 支持 overwrite 模式（编辑账单）
export const saveBill = async (bill, overwrite = false, index = null) => {
  try {
    const existing = await loadBills();

    let updated;
    if (overwrite && index !== null && index >= 0 && index < existing.length) {
      updated = [...existing];
      updated[index] = bill;
    } else {
      updated = [...existing, bill];
    }

    await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('❌ Failed to save bill:', e);
  }
};

export const loadBills = async () => {
  try {
    const stored = await AsyncStorage.getItem(BILLS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load bills:', e);
    return [];
  }
};

export const deleteBill = async (indexToDelete) => {
  try {
    const current = await loadBills();
    const updated = current.filter((_, i) => i !== indexToDelete);
    await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('❌ Failed to delete bill:', e);
  }
};

// ----------------- Payers -----------------

export const savePayer = async (payerName) => {
  try {
    const existing = await loadPayers();
    if (!existing.includes(payerName)) {
      const updated = [...existing, payerName];
      await AsyncStorage.setItem(PAYERS_KEY, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save payer:', e);
  }
};

export const loadPayers = async () => {
  try {
    const stored = await AsyncStorage.getItem(PAYERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load payers:', e);
    return [];
  }
};

// ----------------- Members -----------------

export const saveMember = async (memberName) => {
  try {
    const existing = await loadMembers();
    if (!existing.includes(memberName)) {
      const updated = [...existing, memberName];
      await AsyncStorage.setItem(MEMBERS_KEY, JSON.stringify(updated));
    }
  } catch (e) {
    console.error('❌ Failed to save member:', e);
  }
};

export const loadMembers = async () => {
  try {
    const stored = await AsyncStorage.getItem(MEMBERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('❌ Failed to load members:', e);
    return [];
  }
};

export const deleteMember = async (memberName) => {
  try {
    const members = await loadMembers();
    const updated = members.filter((m) => m !== memberName);
    await AsyncStorage.setItem(MEMBERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('❌ Failed to delete member:', e);
  }
};

// ----------------- Utility -----------------

export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([BILLS_KEY, PAYERS_KEY, MEMBERS_KEY]);
  } catch (e) {
    console.error('❌ Failed to clear all data:', e);
  }
};