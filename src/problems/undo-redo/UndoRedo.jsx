import { useEffect, useState } from "react";

function UndoRedo() {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  function handleChange(e) {
    const newValue = e.target.value;
    setText(newValue);
    setHistory((prev) => [...prev, newValue]);
  }

  function handleRedo() {}

  function handleUndo() {
    
  }

  return (
    <div className="undoRedo">
      <h1>Undo Redo History</h1>

      <div className="container">
        <textarea onChange={handleChange} data-testid="textarea" />

        <div className="buttons">
          <button onClick={handleRedo} data-testid="redo-button">
            Redo
          </button>
          <button onClick={handleUndo} data-testid="undo-button">
            Undo
          </button>
        </div>
      </div>
    </div>
  );
}

export default UndoRedo;
