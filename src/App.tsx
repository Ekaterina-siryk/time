import { useState, type FC } from 'react';
import type { ClockItem } from './types';
import { WorldClockForm } from './components/WorldClockForm';
import { WorldClockList } from './components/WorldClockList';
import './App.css';

const INITIAL_CLOCKS: ClockItem[] = [
  { id: 1, name: 'Moscow', timezoneOffset: 3 },
  { id: 2, name: 'London', timezoneOffset: 0 },
];

export const App: FC = () => {
  const [clocks, setClocks] = useState<ClockItem[]>(INITIAL_CLOCKS);

  const handleAddClock = (name: string, timezoneOffset: number) => {
    const newClock: ClockItem = {
      id: Date.now(),
      name,
      timezoneOffset,
    };
    setClocks((prev) => [...prev, newClock]);
  };

  const handleRemoveClock = (id: number) => {
    setClocks((prev) => prev.filter((clock) => clock.id !== id));
  };

  return (
    <div className="app-container">
      <WorldClockForm onAddClock={handleAddClock} />
      <WorldClockList clocks={clocks} onRemoveClock={handleRemoveClock} />
    </div>
  );
};

export default App;
