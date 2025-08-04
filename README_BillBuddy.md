# BillBuddy

**BillBuddy** is a simple mobile bill-splitting app built with **React Native** and **Expo**. It allows users to track shared expenses, add participants, assign payers, and view summaries — all in a clean, intuitive interface.

---

## 🚀 Features

- Add bills with:
  - Title, amount, date
  - Currency selector (USD, CAD, CNY, JPY, EUR, GBP, TWD)
  - Payer and participants from pre-defined people list
- Edit existing bills
- Delete bills
- Persistent storage using `AsyncStorage`
- Manage people list via a dedicated **People** tab
- Navigation via Bottom Tabs (Bills, Add, Summary, People)
- [Upcoming] Support for **Dark Mode**

---

## 📁 Project Structure

```bash
.
├── App.js                      # Main app navigation
├── screens/
│   ├── AddBillScreen.js
│   ├── BillListScreen.js
│   ├── EditBillScreen.js
│   ├── SummaryScreen.js
│   ├── PeopleScreen.js
├── components/
│   ├── PayerInput.js
│   ├── ParticipantInput.js
├── utils/
│   └── storage.js              # Bill, payer, member storage
├── constants/
│   └── theme.js                # Dark/Light theme variables
```

---

## 🛠 Dependencies

- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`
- `@react-native-picker/picker`
- `@react-native-async-storage/async-storage`
- `@react-native-community/datetimepicker`
- `react-native-dropdown-picker`
- `react-native-screens`
- `react-native-safe-area-context`
- `react-native-gesture-handler`
- `react-native-reanimated`

---

## 🧪 Known Issues

- Edit screen previously appended a duplicate entry rather than updating in place (✅ now resolved).
- Currency dropdown not scrollable (✅ resolved via `listMode="SCROLLVIEW"` and height tweaks).
- Participant modal was hard to dismiss; now includes a top-right "Done" button.
- Navigation to `EditBillScreen` required correct `billIndex` to properly update existing bills.

---

## 📆 Last Updated

**August 04, 2025**

---

Made with ❤️ for splitting bills among friends.
