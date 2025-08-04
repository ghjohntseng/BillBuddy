import AsyncStorage from '@react-native-async-storage/async-storage';

const BILLS_KEY = 'BILLBUDDY_BILLS';
const PAYERS_KEY = 'BILLBUDDY_PAYERS';
const PARTICIPANTS_KEY = 'BILLBUDDY_PARTICIPANTS';

// 保存账单
export const saveBill = async (bill) => {
  try {
    const stored = await AsyncStorage.getItem(BILLS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    parsed.push(bill);
    await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(parsed));
  } catch (error) {
    console.error('❌ Failed to save bill:', error);
  }
};

// 加载账单
export const loadBills = async () => {
  try {
    const stored = await AsyncStorage.getItem(BILLS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('❌ Failed to load bills:', error);
    return [];
  }
};

// 保存 Payer（并避免重复）
export const savePayer = async (name) => {
  try {
    const stored = await AsyncStorage.getItem(PAYERS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    if (!parsed.includes(name)) {
      parsed.push(name);
      await AsyncStorage.setItem(PAYERS_KEY, JSON.stringify(parsed));
    }
  } catch (error) {
    console.error('❌ Failed to save payer:', error);
  }
};

// 加载 Payer 列表
export const loadPayers = async () => {
  try {
    const stored = await AsyncStorage.getItem(PAYERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('❌ Failed to load payers:', error);
    return [];
  }
};

// 保存参与人（避免重复）
export const saveParticipants = async (names) => {
  try {
    const stored = await AsyncStorage.getItem(PARTICIPANTS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    const merged = Array.from(new Set([...parsed, ...names]));
    await AsyncStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(merged));
  } catch (error) {
    console.error('❌ Failed to save participants:', error);
  }
};

// 加载参与人
export const loadParticipants = async () => {
  try {
    const stored = await AsyncStorage.getItem(PARTICIPANTS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('❌ Failed to load participants:', error);
    return [];
  }
};