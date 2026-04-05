import { useState } from "react";
import "./styles.css";
const GridLights = ({ n = 5 }) => {
  const [toggleCounts, setToggleCounts] = useState({});

  const handleCellClick = (clickedId) => {
    const affected = [clickedId, ...findAffectedCells(clickedId, n)];
    setToggleCounts((prev) => {
      const updated = { ...prev };
      affected.forEach((id) => {
        updated[id] = (updated[id] || 0) + 1;
      });
      return updated;
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2>Grid Lights</h2>
      <div>
        {Array.from({ length: n }, (_, rowIdx) => {
          return (
            <div style={{ display: "flex" }} key={`row_${rowIdx}`}>
              {Array.from({ length: n }, (_, colIdx) => {
                const id = `cell_${rowIdx}_${colIdx}`;
                return <GridCell key={id} id={id} isOn={(toggleCounts[id] || 0) % 2 !== 0} onClick={handleCellClick} />;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const GridCell = ({ id, isOn, onClick }) => {
  return <span id={id} role="cell" style={isOn ? CELL_ON : CELL_OFF} onClick={() => onClick(id)}></span>;
};

const findAffectedCells = (toggledItem, n) => {
  if (!toggledItem) return [];
  let affectedCells = [];

  const [_, r, c] = toggledItem.split("_");
  const row = Number(r);
  const col = Number(c);
  if (row - 1 >= 0) affectedCells.push(`cell_${row - 1}_${col}`);
  if (row + 1 < n) affectedCells.push(`cell_${row + 1}_${col}`);
  if (col - 1 >= 0) affectedCells.push(`cell_${row}_${col - 1}`);
  if (col + 1 < n) affectedCells.push(`cell_${row}_${col + 1}`);
  return affectedCells;
};

const CELL_ON = {
  width: "40px",
  height: "40px",
  margin: "2px",
  "background-color": "gold",
  border: "1px solid black",
  cursor: "pointer",
};

const CELL_OFF = {
  width: "40px",
  height: "40px",
  margin: "2px",
  "background-color": "lightgray",
  border: "1px solid black",
  cursor: "pointer",
};
export default GridLights;
