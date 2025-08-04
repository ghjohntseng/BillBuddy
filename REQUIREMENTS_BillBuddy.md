# 📦 BillBuddy Setup Requirements

This document outlines all the prerequisites and setup instructions for running the **BillBuddy** app locally using **Expo** and **React Native**.

---

## 📁 Project Environment

- **Project Name**: `billbuddycleanv2`
- **React Native Version**: 0.79.5
- **React Version**: 19.0.0
- **Expo SDK**: ~53.0.20
- **TypeScript**: ~5.8.3 (optional, currently included in devDependencies)

---

## 🧩 Dependencies

### Runtime

```json
{
  "@expo/vector-icons": "^14.1.0",
  "@react-native-async-storage/async-storage": "^2.2.0",
  "@react-native-community/datetimepicker": "^8.4.3",
  "@react-native-picker/picker": "^2.11.1",
  "@react-navigation/bottom-tabs": "^7.4.5",
  "@react-navigation/native": "^7.1.17",
  "@react-navigation/native-stack": "^7.3.24",
  "expo": "~53.0.20",
  "expo-splash-screen": "^0.30.10",
  "expo-status-bar": "~2.2.3",
  "react-native-dropdown-picker": "^5.4.6"
}
```

### Dev Dependencies

```json
{
  "@babel/core": "^7.20.0",
  "@types/react": "~19.0.10",
  "typescript": "~5.8.3"
}
```

---

## 🧪 Development Environment

- **IDE**: Visual Studio Code
- **Terminal**: macOS Terminal / zsh / bash
- **Package Manager**: npm (via Node.js ≥ 18 recommended)
- **Mobile Preview**: Expo Go App on iOS/Android or iOS Simulator / Android Emulator

---

## 🚀 How to Run the App

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd billbuddycleanv2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo development server:
   ```bash
   npm start
   ```

4. Scan the QR code using **Expo Go App** or launch the simulator.

---

## 🌐 Platform Compatibility

| Platform    | Status     |
|-------------|------------|
| iOS         | ✅ Supported |
| Android     | ✅ Supported |
| Web         | ⚠️ Limited testing (basic functionality only) |

---

## ⚙️ App Configuration

Located in `app.json`:
- Splash screen
- Icons
- Adaptive icon config
- Light mode by default (can be configured to auto/dark)
- Favicon for web

---

## 📋 Notes

- Developed using Expo for streamlined mobile testing.
- Default theme is light mode, but dark mode setup is supported.
- Data is persisted using `@react-native-async-storage/async-storage`.

---

## 🔍 Testing

- Run on iPhone via Expo Go for UI/UX validation
- Run on Android Emulator for feature compatibility
- Tested basic performance and error handling locally