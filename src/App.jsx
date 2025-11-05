import { useState } from 'react';
import './App.css';

function App() {
  const [number1, setNumber1] = useState('');
  const [number2, setNumber2] = useState('');
  const [sum, setSum] = useState(null);
  const [error, setError] = useState('');

  const handleCalculateSum = () => {
    if (number1 === '' || number2 === '') {
      setError('Both input fields must be filled.');
      setSum(null);
      return;
    }

    const num1 = parseFloat(number1);
    const num2 = parseFloat(number2);

    if (isNaN(num1) || isNaN(num2)) {
      setError('Inputs must be valid numbers.');
      setSum(null);
    } else {
      setSum(num1 + num2);
      setError('');
    }
  };

  return (
    <div className="App">
      <h1>Sum Calculator</h1>
      <div className="input-container">
        <input
          type="text"
          value={number1}
          onChange={(e) => setNumber1(e.target.value)}
          placeholder="Number 1"
        />
        <input
          type="text"
          value={number2}
          onChange={(e) => setNumber2(e.target.value)}
          placeholder="Number 2"
        />
      </div>
      <button onClick={handleCalculateSum}>Calculate Sum</button>
      {sum !== null && <div className="result">Result: {sum}</div>}
      {error && <div className="error">{error}</div>}
    </div>
  );
}

export default App;
