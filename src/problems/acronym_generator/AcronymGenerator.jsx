import { useState } from "react";

function AcronymGenerator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  function functionHandleInputChange(evt) {
    const text = evt.target.value;
    setInput(text);
    const acronym = toAcronym(text);
    setResult(acronym);
  }
  function toAcronym(text) {
    // Implement acronym logic here
    return text
      .split(" ")
      .map((word) => word.trim())
      .map((word) => word[0]?.toUpperCase())
      .join("");
  }

  return (
    <div>
      <h1>Acronym Generator</h1>
      <p>An acronym is formed by taking the first letter of each word in a phrase and converting them to uppercase.</p>

      <div>
        <input
          data-testid="input"
          type="text"
          placeholder="Enter a phrase..."
          value={input}
          onChange={functionHandleInputChange}
        />
        <button data-testid="generate-button">Generate</button>
        <p data-testid="result">Result : {result}</p>
      </div>
    </div>
  );
}
export default AcronymGenerator;
