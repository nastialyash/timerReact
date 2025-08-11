// Timer.jsx
import { useState, useEffect } from 'react';

function Timer() {
  const [input, setInput] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (running && !paused && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running, paused, seconds]);

  const handleStart = () => {
    setSeconds(Number(input));
    setRunning(true);
    setPaused(false);
  };

  const handlePause = () => setPaused(true);
  const handleStop = () => {
    setRunning(false);
    setPaused(false);
    setSeconds(0);
  };

  return (
    <div>
      <h2>Timer</h2>
      <input
        type="number"
        placeholder="Enter second"
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <div>
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pauzz</button>
        <button onClick={handleStop}>Stop</button>
      </div>
      <h3>{seconds} second</h3>
    </div>
  );
}

export default Timer;