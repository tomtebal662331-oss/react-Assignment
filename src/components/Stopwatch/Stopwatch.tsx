import { useEffect, useState } from 'react';
import { formatTime } from '../../utils/formatTime';
import './Stopwatch.css';

function Stopwatch() {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setElapsedTime((previousTime) => previousTime + 10);
    }, 10);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isRunning]);

  function handleStart() {
    setIsRunning(true);
  }

  function handlePause() {
    setIsRunning(false);
  }

  function handleReset() {
    setIsRunning(false);
    setElapsedTime(0);
  }

  return (
    <div className="stopwatch">
      <div className="stopwatch__time" aria-live="off">
        {formatTime(elapsedTime)}
      </div>

      <div className="stopwatch__buttons">
        <button
          className="stopwatch__button stopwatch__button--start"
          type="button"
          onClick={handleStart}
        >
          Start
        </button>
        <button
          className="stopwatch__button stopwatch__button--pause"
          type="button"
          onClick={handlePause}
        >
          Pause
        </button>
        <button
          className="stopwatch__button stopwatch__button--reset"
          type="button"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Stopwatch;
