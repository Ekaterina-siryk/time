import { useState, useEffect, type FC } from 'react';
import type { ClockItem } from '../types';

interface WorldClockProps {
  clock: ClockItem;
  onRemove: (id: number) => void;
}

const getCityTime = (timezoneOffset: number): Date => {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + timezoneOffset * 3600000);
};

export const WorldClock: FC<WorldClockProps> = ({ clock, onRemove }) => {
  const [cityTime, setCityTime] = useState<Date>(() =>
    getCityTime(clock.timezoneOffset)
  );

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setCityTime(getCityTime(clock.timezoneOffset));
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [clock.timezoneOffset]);

  const hours = cityTime.getHours() % 12;
  const minutes = cityTime.getMinutes();
  const seconds = cityTime.getSeconds();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  const formattedDigital = cityTime.toLocaleTimeString('ru-RU', {
    hour12: false,
  });

  return (
    <div className="clock-card">
      <div className="clock-title">{clock.name}</div>

      <div className="clock-wrapper">
        <button
          type="button"
          className="remove-btn"
          onClick={() => onRemove(clock.id)}
          title="Удалить часы"
          aria-label={`Удалить часы ${clock.name}`}
        >
          ×
        </button>

        <div className="clock-dial" title={`Текущее время: ${formattedDigital}`}>
          {/* Часовая стрелка */}
          <div
            className="hand hour-hand"
            style={{ transform: `rotate(${hourDeg}deg)` }}
          />
          {/* Минутная стрелка */}
          <div
            className="hand minute-hand"
            style={{ transform: `rotate(${minuteDeg}deg)` }}
          />
          {/* Секундная стрелка (пунктирная, как на макете) */}
          <div
            className="hand second-hand"
            style={{ transform: `rotate(${secondDeg}deg)` }}
          />
        </div>
      </div>

      <div className="digital-time">{formattedDigital}</div>
    </div>
  );
};
