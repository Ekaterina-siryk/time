import { type FC } from 'react';
import type { ClockItem } from '../types';
import { WorldClock } from './WorldClock';

interface WorldClockListProps {
  clocks: ClockItem[];
  onRemoveClock: (id: number) => void;
}

export const WorldClockList: FC<WorldClockListProps> = ({
  clocks,
  onRemoveClock,
}) => {
  return (
    <div className="clock-list">
      {clocks.map((clock) => (
        <WorldClock key={clock.id} clock={clock} onRemove={onRemoveClock} />
      ))}
    </div>
  );
};
