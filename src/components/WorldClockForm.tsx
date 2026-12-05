import { useState, type FC, type FormEvent } from 'react';

interface WorldClockFormProps {
  onAddClock: (name: string, timezoneOffset: number) => void;
}

export const WorldClockForm: FC<WorldClockFormProps> = ({ onAddClock }) => {
  const [name, setName] = useState<string>('');
  const [timezone, setTimezone] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const parsedOffset = Number(timezone);

    if (!trimmedName || timezone.trim() === '' || Number.isNaN(parsedOffset)) {
      return;
    }

    if (parsedOffset < -12 || parsedOffset > 14) {
      return;
    }

    onAddClock(trimmedName, parsedOffset);
    setName('');
    setTimezone('');
  };

  return (
    <form className="clock-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="city-name">Название</label>
        <input
          id="city-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Например, Moscow"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="timezone-offset">Временная зона</label>
        <input
          id="timezone-offset"
          type="number"
          step="0.5"
          min="-12"
          max="14"
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          placeholder="Например, 3"
          required
        />
      </div>

      <button type="submit" className="add-btn">
        Добавить
      </button>
    </form>
  );
};
