# 📱 BillBuddy

> Your happy little bill-splitting assistant

BillBuddy is a mobile app built with **React Native + Expo**, designed to make group expense tracking and multi-currency settlement fun, fair, and effortless. Perfect for friends traveling, roommates sharing rent, or teams managing shared budgets.

---

## ✨ Features

- 📋 Record shared expenses with:
  - Title
  - Amount
  - Payer
  - Participants
  - Currency (USD, CAD, CNY...)

- ⚖️ Auto-split bills based on participation
- 📊 Summary view:
  - Total paid / share / balance per person
  - Color-coded transfer messages
- 🌍 Multi-currency support (grouped by currency)
- 📱 Works on iOS and Android
- 👥 Member management via People tab
- 📝 Edit/Delete existing bills
- 🌓 Dark mode (coming soon)

---

## 📦 Tech Stack

- [Expo](https://expo.dev/) (React Native runtime)
- [React Navigation](https://reactnavigation.org/) (Tab + Stack navigation)
- Local storage with AsyncStorage
- State managed with React `useState` and `useFocusEffect`
- No backend required (local-only MVP)

---

## 🚀 Getting Started

```bash
# Clone project or unzip
cd BillBuddy
npm install
npx expo start
```

Scan the QR code with **Expo Go App** on your iPhone/Android.

---

## 📁 Project Structure

```
BillBuddy/
├── App.js                      # Entry point with navigation and routes
├── package.json                # Dependencies and scripts
├── constants/
│   └── theme.js                # Light/Dark theme config
├── screens/
│   ├── AddBillScreen.js        # Add new bill
│   ├── EditBillScreen.js       # Edit existing bill
│   ├── BillListScreen.js       # All bills
│   ├── SummaryScreen.js        # Summary per person
│   └── PeopleScreen.js         # Manage members
├── components/
│   ├── PayerInput.js           # Select payer (scrollable)
│   └── ParticipantInput.js     # Add participants (tag-based)
├── utils/
│   └── storage.js              # AsyncStorage logic (bills, members)
├── assets/
│   ├── icon.png                # App icon
│   └── splash.png              # Splash screen
```

---

## 🛣️ Roadmap

- ✅ Add/Edit/Delete bill
- ✅ People tab for member management
- ✅ Dynamic payer & participant selector
- ✅ Local persistent storage
- 🔜 Export/share summary as message
- 🔜 Dark mode toggle
- 🔜 Cloud sync

---

## 👨‍💻 Author

Maintained by [@ghjohntseng](https://github.com/ghjohntseng)

Feel free to fork, contribute, or suggest features!

---

## 📄 License

MIT License - free for personal and commercial use