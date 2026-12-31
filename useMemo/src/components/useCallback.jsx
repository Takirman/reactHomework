import { useState, useCallback,memo } from 'react';

const LogButton = memo(({ onClick }) => {
console.log('Отрисовка LogButton');

return (
  <button onClick={onClick}>Добавить лог</button>
  );
});

export function CounterWithLog() {
const [count, setCount] = useState(0);
const [logs, setLogs] = useState([]);

const handleAddLog = useCallback(() => {
  const newLog = `Лог создан в ${new Date().toLocaleTimeString()}`;
  setLogs(p => [...p, newLog]);
}, []);

const handleIncrement = useCallback(() => {
setCount(p => p + 1);
}, []);
return (
<div>
<h2>Счетчик: {count}</h2>

<button onClick={handleIncrement}>
  Увеличить
  </button>

<hr />

<LogButton onClick={handleAddLog} />
<ul>
{logs.map((log, index) => (
<li key={index}>{log}</li>
))}
</ul>
</div>
);
}