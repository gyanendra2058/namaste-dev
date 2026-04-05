import { useEffect, useState } from "react";

function AutoSaveInput() {
  const [text, setText] = useState(() => {
    const inputText = localStorage.getItem("inputText");
    return inputText || "";
  });

  function handleTextChange(evt) {
    const inputText = evt.target.value;
    setText(inputText);
    localStorage.setItem("inputText", inputText);
  }

  function handleClearBtn() {
    setText("");
    localStorage.setItem("inputText", "");
  }
  return (
    <div>
      <h1>Auto Save Input</h1>
      <form className="form">
        <label>Name:</label>
        <input data-testid="input-field" type="text" name="name" value={text} onChange={handleTextChange} />
        <button type="button" data-testid="clear-btn" onClick={handleClearBtn}>
          Clear
        </button>
      </form>
    </div>
  );
}

export default AutoSaveInput;
