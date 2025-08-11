
import { useState, useEffect } from 'react';

function CurrentTime() {
  const [time, setTime] = useState(new Date());
  const [longFormat, setLongFormat] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = longFormat
    ? time.toLocaleTimeString()
    : time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div>
      <h2>Current time:</h2>
      <p>{formatTime}</p>
      <button onClick={() => setLongFormat(prev => !prev)}>
        Change format ({longFormat ? 'Long' : 'Short'})
      </button>
    </div>
  );
}

export default CurrentTime;