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

---

## 📦 Tech Stack

- [Expo](https://expo.dev/) (React Native runtime)
- [React Navigation](https://reactnavigation.org/) (Tab-based screen layout)
- State managed with React `useState`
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
├── App.js                   # Entry point with tab navigation
├── package.json             # Project dependencies
├── screens/
│   ├── AddBillScreen.js     # Add new expense
│   ├── BillListScreen.js    # View all bills
│   └── SummaryScreen.js     # View calculated settlements
├── utils/
│   └── settle.js            # Core settlement logic
├── assets/
│   └── icon.png             # App icon
```

---

## 🛣️ Roadmap

- ✅ Bill input form
- ✅ Settlement by currency
- ✅ Dynamic share calculation
- 🔜 Save bills to local storage
- 🔜 Firebase cloud sync for teams
- 🔜 Export/share summary as message
- 🔜 Customizable participant list

---

## 👨‍💻 Author

Maintained by [@ghjohntseng](https://github.com/ghjohntseng)

Feel free to fork, contribute, or suggest features!

---

## 📄 License

MIT License - free for personal and commercial use