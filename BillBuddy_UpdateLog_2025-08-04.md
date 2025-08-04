# 📘 BillBuddy Development Update Log

## 📅 Date: August 4, 2025

---

## ✅ Summary

Today's development work focused on **completing all core features** for bill management, including:

- ✅ Adding, editing, and deleting bills
- ✅ Selecting payer and participants from member list
- ✅ UI improvements and visual polishing
- ✅ Refactored storage system with overwrite support
- ✅ Began groundwork for dark mode support via `useColorScheme` and `theme.js`

---

## 🆕 New Feature Highlights

### 1. ✏️ `EditBillScreen.js` — ✅ **Implemented**
- Allows full editing of an existing bill: title, amount, date, currency, payer, and participants.
- Accessed via tapping a bill from the `BillListScreen`.
- Uses route params: `billIndex` and `bill` to identify the selected bill.
- Includes scrollable `DropDownPicker` for currency.
- Reuses modal-style UI for payer and participants selection.

---

## 📄 Screens Updated

### 2. ➕ `AddBillScreen.js`
- Replaced all manual input fields with dropdown/modals:
  - ✅ `PayerInput` uses modal selection from `@allMembers`
  - ✅ `ParticipantInput` uses multi-select modal with Done button
- Currency uses `react-native-dropdown-picker` with scrollable dropdown list
- Added `useFocusEffect` to re-fetch member data every time the screen focuses
- Reordered fields: title → amount → date → currency → payer → participants

---

### 3. 📋 `BillListScreen.js`
- Each bill row includes:
  - Top: **title + currency** left aligned, **date** right aligned
  - Middle: amount + payer
  - Bottom: participants
- Tapping on a bill navigates to `EditBillScreen`
- Trash icon allows deleting a bill with confirmation
- Layout & spacing improved: no more "top-to-bottom" crammed styles
- Now uses `TouchableOpacity` for full card area interaction

---

### 4. 👤 `PeopleScreen.js`
- Added new tab for managing member list (all potential payers/participants)
- Features:
  - Add new members (name input)
  - Show current members
  - Remove members
- Members are stored under `@allMembers` in `AsyncStorage`

---

### 5. 🧾 `PayerInput.js`
- Modal-style dropdown for selecting payer
- All members loaded from `@allMembers`
- Styled cleanly with list items and cancel button

---

### 6. 👥 `ParticipantInput.js`
- Multi-select modal with scrollable list of members
- Selected participants shown as "chips" with ❌ button to remove
- Includes a "Done" button to close modal

---

## 💾 Storage Refactor (`storage.js`)
- Completely refactored to include:
  - `saveBill(bill, overwriteMode = false)` — can append or overwrite
  - `loadBills()`, `loadPayers()`, `loadMembers()` — all safe with fallback
  - `savePayer()`, `saveMember()` — de-duplicate entries
  - `deleteMember()` and `clearAllData()` helpers

---

## 🧭 Navigation (`App.js`)
- Added `EditBillScreen` to `Stack.Navigator`
- Tab screens:
  - `Bills`, `Add`, `Summary`, `People`
- Stack screens:
  - `BillDetail`, `EditBill`
- Icons using `Ionicons`, consistent for all routes

---

## 🎨 UI/UX Improvements
- Adjusted margins, spacing, and typography
- Removed overly colorful emojis (e.g., 📅)
- Improved readability of list items and modals
- ScrollView padding increased to avoid overlapping with keyboard
- Picker dropdown sizing (`zIndex`, scroll height) adjusted

---

## 🌙 Dark Mode Setup (in progress)
- ✅ Created `constants/theme.js` with light and dark theme colors
- ✅ Set up `useColorScheme()` in `App.js`
- ⚠️ Not yet applied across all screens
- 💡 Future plan: wrap components with ThemeContext or custom `useTheme()`

---

## 🐞 Known Issues / Bugs To Fix
| 🧩 Issue | 📄 Location | 🛠️ Status |
|---------|-------------|-----------|
| Saving edited bill results in duplicate entry | `EditBillScreen.js` → `saveBill()` | 🔧 Fixed with overwrite logic |
| Payer still showing text input fallback sometimes | `AddBillScreen.js` / `PayerInput.js` | ⚠️ Need to ensure correct hook-based data refresh |
| Currency dropdown sometimes overlays other components | `DropDownPicker` | ✅ Scroll issue resolved with `listMode="SCROLLVIEW"` |
| Participant "Done" button was hard to access | `ParticipantInput.js` | ✅ Moved to top-right of modal |
| Not all pages updated with dark mode styling | All screens | 🕓 Pending |
| `EditBillScreen` did not support editing payer/participants initially | Fixed | ✅ Added modal selection UI |

---

## ✅ Wrap Up

Today’s session achieved major milestones in:
- 🔧 Core functionality completion
- 🧠 State consistency and navigation structure
- 💅 Visual UI improvement
- 🔜 Future-ready architecture (Dark Mode support)

---

## 🔮 Tomorrow’s Goals
- Apply dark mode styling across all screens
- Begin implementing summary logic in `SummaryScreen`
- Refactor modal styles into reusable components
- Create better `README.md` and GitHub documentation
