# ✨ BillBuddy Event Feature - Development Plan

## 📅 Date: 2025-08-04

---

## ✅ New Feature: Support for Multiple Events

### Overview
Enable users to manage bills across multiple activities (events), such as:
- Japan 2025 Trip
- Ski Weekend
- Wedding Prep

Each event holds its own:
- Bill list
- Summary
- People

---

## 🆕 Screen: `EventsScreen.js`

### 🔹 Features
- 📋 View all events
- ➕ Create new event (e.g. "Japan 2025")
- ✏️ Rename existing event
- 🗑️ Delete event with confirmation
- 📂 Click to navigate to bill tab for the selected event

### 🗂️ UI Design
- FlatList of event names
- Long press: edit or delete
- Press: set current event and navigate to `Home` (tab navigator)

---

## 🧠 Data Structure

```json
[
  {
    "id": "event-uuid-1",
    "name": "Japan 2025",
    "bills": [ ... ]
  },
  {
    "id": "event-uuid-2",
    "name": "Ski Trip",
    "bills": [ ... ]
  }
]
```

Also store `@currentEventId` in AsyncStorage for state persistence.

---

## 🛠️ Required Updates

### 🔧 `storage.js`
- `saveEvent`, `loadEvents`, `deleteEvent`, `renameEvent`
- `setCurrentEventId`, `getCurrentEventId`

### ⚙️ App Navigation
- `App.js` reads `currentEventId` from storage on startup
- Each screen (Bills, Add, Summary, People) filtered by selected event

---

## 🔗 Navigation Flow

1. App launches -> Loads current event from storage
2. If none, go to EventsScreen
3. Once selected, load tab navigator (Bills/Add/Summary/People)
4. All data access (e.g., `saveBill`) scoped to `eventId`

---

## ⏭️ Next Steps
- [x] Build `EventsScreen`
- [ ] Route: Events → Home (with currentEvent context)
- [ ] Modify `storage.js` to support scoped events
- [ ] Modify `BillListScreen`, `AddBillScreen`, `SummaryScreen`, and `PeopleScreen` to read/write inside current event

---
