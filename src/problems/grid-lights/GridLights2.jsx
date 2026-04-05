import { useState } from "react";
import "./styles.css";

const TOTAL = 9;
const GRID_SIZE = 3;
const INITIAL_STATE = Array.from({ length: 9 }, () => false);

export default function GridLights2() {
  const [gridState, setGridState] = useState(INITIAL_STATE);
  const [activationOrder, setActivationOrder] = useState([]);
  const [isDeactivating, setIsDeactivating] = useState(false);

  const handleClick = (index) => {
    if (gridState[index] || isDeactivating) return;

    const newOrder = [...activationOrder, index];

    setGridState((prev) => {
      let temp = [...prev];
      temp[index] = true;
      return temp;
    });

    setActivationOrder(newOrder);

    if (newOrder.length === TOTAL) {
      setIsDeactivating(true);
      const reversed = [...newOrder].reverse();
      reversed.forEach((cellIndex, i) => {
        setTimeout(
          () => {
            setGridState((prev) => {
              const temp = [...prev];
              temp[cellIndex] = false;
              return temp;
            });
            if (i === reversed.length - 1) {
              setActivationOrder([]);
              setIsDeactivating(false);
            }
          },
          (i + 1) * 300,
        );
      });
    }
  };


  const resetGrid = () => {
    // TODO: Implement reset logic
    setGridState(INITIAL_STATE);
    setActivationOrder([]);
  };

  const findClass = (index) => {
    return gridState[index] ? "active" : "";
  };

  return (
    <div className="main-container">
      <h1 className="grid-title">Grid Lights</h1>

      <div className="button-section">
        <button onClick={resetGrid} data-testid="reset-btn">
          Reset Grid
        </button>
      </div>

      <div className="cinema-hall" data-testid="grid-lights">
        {Array.from({ length: GRID_SIZE }, (_, rowIdx) => (
          <div className="row" key={rowIdx}>
            {Array.from({ length: GRID_SIZE }, (_, colIdx) => {
              const index = rowIdx * GRID_SIZE + colIdx;
              return (
                <div
                  key={index}
                  className={`cell col ${findClass(index)}`}
                  onClick={() => handleClick(index)}
                  data-testid={`cell-${index}`}
                ></div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
