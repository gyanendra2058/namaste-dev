import React, { useState } from "react";
import "./styles.css";
function PriceRangeSlider({ MIN = 0, MAX = 10000, STEP = 100 }) {
  const [minVal, setMinVal] = useState(2000);
  const [maxVal, setMaxVal] = useState(8000);

  const handleMinChange = (e) => {
    const val = Math.min(Number(e.target.value), maxVal - STEP);
    setMinVal(val);
  };
  const handleMaxChange = (e) => {
    const val = Math.max(Number(e.target.value), minVal + STEP);
    setMaxVal(val);
  };
  const leftPercent = ((minVal - MIN) / (MAX - MIN)) * 100;
  const rightPercent = ((maxVal - MIN) / (MAX - MIN)) * 100;
  return (
    <div className="slider-container">
      <h2>Price Range</h2>

      {/* Inputs */}
      <div className="inputs">
        <div>
          <label htmlFor="min">Min Price:</label>
          <input
            data-testid="input-min"
            type="number"
            value={minVal}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={handleMinChange}
          />
        </div>
        <div>
          <label htmlFor="max">Max Price:</label>
          <input
            data-testid="input-max"
            type="number"
            value={maxVal}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={handleMaxChange}
          />{" "}
        </div>
      </div>

      {/* Sliders */}

      <div className="slider-track">
        <div
          className="slider-label"
          style={{ left: `${leftPercent}%`, transform: "translateX(-50%)" }}
          data-testid="label-min"
        >
          ₹{minVal}
        </div>

        <input
          className="thumb thumb--left"
          data-testid="slider-min"
          type="range"
          value={minVal}
          min={MIN}
          max={MAX}
          step={STEP}
          onChange={handleMinChange}
        />
        <div
          className="slider-label"
          style={{ left: `${rightPercent}%`, transform: "translateX(-50%)" }}
          data-testid="label-max"
        >
          ₹{maxVal}
        </div>
        <input
          className="thumb thumb--right"
          data-testid="slider-max"
          type="range"
          value={maxVal}
          min={MIN}
          max={MAX}
          step={STEP}
          onChange={handleMaxChange}
        />
        {/* Labels */}
        {/* Track fill placeholder */}

        <div className="slider-active-range" style={{ left: `${leftPercent}%`, right: `${100 - rightPercent}%` }} />
      </div>
    </div>
  );
}

export default PriceRangeSlider;
