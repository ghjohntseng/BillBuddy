# 🧾 Multi-Event Architecture in BillBuddy

> Last updated: 2025-08-04

BillBuddy now supports **multiple activity/event management**, allowing users to keep separate sets of bills, payers, and participants for each trip or occasion. Here's a full breakdown of the changes made and the underlying logic.

---

## 🎯 Why Multi-Event?

Originally, all data was stored under static keys like `@bills`, `@members`, and `@payers`, which meant:

- Only one trip’s data could be stored at a time.
- Users had to delete old data to start tracking new events.

Now, each event has its own isolated data storage using namespaced keys:

```
@bills_Japan2025
@members_Japan2025
@payers_Japan2025
```

This ensures **clean separation of data per event**.

---

## 🧠 Event Context (`utils/EventContext.js`)

We created a global context to manage the current event (`selectedEvent`).

### What It Does:

- Provides a shared `selectedEvent` across all screens
- Persists the selected event in `AsyncStorage`
- Exposes `updateEvent(eventName)` to change it

### Why?

Avoids the need to pass `event` as props between screens.

---

## 🏗 Wrap App in Provider

We wrapped the `App.js` navigation tree like this:

```jsx
<EventProvider>
  <NavigationContainer>...</NavigationContainer>
</EventProvider>
```

This ensures **all pages can access `selectedEvent`** with a simple hook.

---

## 💾 Storage Refactor

We updated the `storage.js` functions to accept an `event` argument:

```js
AsyncStorage.setItem("@bills_" + event, JSON.stringify(data));
```

Examples:
- For `"Japan2025"` → stored at `@bills_Japan2025`
- For `"SkiTrip"` → stored at `@bills_SkiTrip`

---

## 🧬 Pages Use `selectedEvent`

Anywhere in the app, you can do:

```js
import { useEvent } from '../utils/EventContext';
const { selectedEvent } = useEvent();
```

This ensures every bill/member is read from and written to the correct event.

---

## ✅ What You Now Support

- Unlimited independent events (e.g. Japan 2025, Ski Trip)
- Clean data separation per event
- Auto-persisted current event
- Centralized management via Context

---

## 🪜 Next Steps

- Create `EventsScreen.js`
  - Add/Edit/Delete named events
  - Select an event to activate it
- If `selectedEvent` is not set, redirect to `EventsScreen`

---

Built with ❤️ using React Native + Expo.
