import { useState } from 'react';
import { RegularComponent } from './components/useMemo';
import { CounterWithLog } from './components/useCallback';

function App() {
const [count, setCount] = useState(0);

const [name, setName] = useState('Иван');

return (
    <div>
      <h1>Демонстрация React.memo</h1>
    <div style={{ marginBottom: '20px' }}>

    <button onClick={() => setCount(count + 1)}>
    Увеличить счетчик: {count}
    </button>

    <button onClick={() => setName(name === 'Иван' ? 'Мария' : 'Иван')}>
    Сменить имя: {name}
    </button>
    </div>

    <div style={{ display: 'flex', gap: '20px' }}>
    <div style={{ border: '2px solid red', padding: '10px' }}>
    <h3>Обычный компонент:</h3>
    <RegularComponent name={name} />
    <CounterWithLog/>
  </div>
  </div>
  </div>
);
}
export default App;