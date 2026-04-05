import React, { useState, useEffect } from "react";
import "./styles.css";

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [currInterval, setCurrInterval] = useState(null);
  useEffect(() => {
    return () => {
      if (currInterval) clearInterval(currInterval);
    };
  }, [currInterval]);

  function handleStart() {
    if (currInterval) return; // already running

    let interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    setCurrInterval(interval);
  }

  function handleStop() {
    let tempInterval = currInterval;
    let currentSeconds = seconds;
    setSeconds(currentSeconds);
    if (tempInterval) clearInterval(tempInterval);
    setCurrInterval(null);
  }

  function handleReset() {
    setSeconds(0);
    if (currInterval) clearInterval(currInterval);
    setCurrInterval(null);
  }
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Time: {seconds}s</h1>{" "}
      <button type="button" onClick={handleStart}>
        Start
      </button>
      <button type="button" onClick={handleStop}>
        Stop
      </button>
      <button type="button" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default Stopwatch;
