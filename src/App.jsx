import { useState } from 'react';

function App() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  const buttons = [
    'AC', 'DEL', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '00', '0', '.', '='
  ];

  const handleClick = (value) => {
    if (value === 'AC') {
      setDisplay('0');
      setExpression('');
      return;
    }

    if (value === 'DEL') {
      setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
      return;
    }

    if (value === '=') {
      try {
        const exp = display
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/−/g, '-')
          .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

        if (!/^[0-9+\-*/.() ]+$/.test(exp)) return;

        const result = Function('"use strict"; return (' + exp + ')')();

        if (!Number.isFinite(result)) {
          setDisplay('Error');
        } else {
          setExpression(display + ' =');
          setDisplay(String(Number(result.toFixed(10))));
        }
      } catch {
        setDisplay('Error');
      }
      return;
    }

    if (display === 'Error') {
      setDisplay('0');
      return;
    }

    if (display === '0' && !['.', '+', '−', '×', '÷', '%'].includes(value)) {
      setDisplay(value);
    } else {
      setDisplay(prev => prev + value);
    }
  };

  return (
    <div className="page">
      <div className="calculator">
        <div className="top">
          <div>
            <h1>Calculator</h1>
            <p>Digital Calculator</p>
          </div>
          <div className="icon">✦</div>
        </div>

        <div className="screen">
          <div className="expression">{expression}</div>
          <div className="display">{display}</div>
        </div>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={
                btn === '=' ? 'equal' :
                ['AC', 'DEL', '%'].includes(btn) ? 'special' :
                ['÷', '×', '−', '+'].includes(btn) ? 'operator' : ''
              }
            >
              {btn}
            </button>
          ))}
        </div>

        <p className="footer">DIGITAL CALCULATOR • REACT PROJECT</p>
      </div>
    </div>
  );
}

export default App;