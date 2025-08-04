# 🧩 Step 3: Storage Layer Refactor for Multi-Event Support

**Date:** 2025-08-04

## 📦 Goal

To isolate data (bills, payers, members) by event using dynamic storage keys in AsyncStorage, enabling support for multiple independent activities like "Japan 2025" and "Ski Trip".

---

## ✅ Changes Made

### 1. Key Structure Updated

Each data type now uses `@key_{{event}}` format:

- `@bills_{{event}}`
- `@payers_{{event}}`
- `@members_{{event}}`

### 2. All Functions Updated

Functions now accept a `selectedEvent` parameter:

```js
loadBills(selectedEvent)
saveBill(bill, selectedEvent, overwrite = false, index = -1)

loadPayers(selectedEvent)
savePayer(payer, selectedEvent)

loadMembers(selectedEvent)
saveMember(name, selectedEvent)
```

### 3. New Utility

```js
clearAllEventData(selectedEvent) // Clears all bills, payers, members under given event
```

---

## 🧠 Why It Matters

This lets users:
- Switch between multiple trips/activities
- Keep separate records
- Avoid polluting data across unrelated events

---

## ⚠️ Required Changes in Screens

Update every screen that calls `loadBills`, `saveBill`, etc. to pass in the current event:

```js
const {{ selectedEvent }} = useContext(EventContext);

const bills = await loadBills(selectedEvent);
await saveBill(bill, selectedEvent);
```

---

## 🗂️ Next Steps

- [ ] Update screens to pass `selectedEvent`
- [ ] Inject `EventContext` where needed
- [ ] Add ability to delete/rename events
