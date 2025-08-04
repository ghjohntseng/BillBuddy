// ✅ 改成这样导出 Context 本身 + hook
import React, { createContext, useContext, useState } from 'react';

export const EventContext = createContext(null); // <--- ✅ 显式导出 Context

export const EventProvider = ({ children }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  return (
    <EventContext.Provider value={{ selectedEvent, setSelectedEvent }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvent must be used within an EventProvider');
  }
  return context;
};