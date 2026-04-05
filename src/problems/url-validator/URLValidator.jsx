import { useState } from "react";

function URLValidator() {
  const [input, setInput] = useState("");
  const [isValid, setIsValid] = useState(null);

  function validateUrl(e) {
    // Write logic to validate the url
    setInput(e.target.value);
    const isValidurl = isValidUrl(e.target.value);
    setIsValid(isValidurl);
  }

  function isValidUrl(url) {
    if (url.includes(" ")) {
      return false;
    }
    if (url.startsWith("https://") || url.startsWith("http://")) {
      // check host name
      const hostnameWithPort = url.split("//").slice(1);
      if (hostnameWithPort.includes("localhost")) {
        return true;
      } else if (hostnameWithPort.includes(".")) {
        // a valid domain name
      }
      return true;
    } else {
      return false;
    }
  }

  return (
    <div>
      <h1>URL Validator</h1>

      <div className="container">
        <input type="url" name="url" data-testid="url-input" value={input} onChange={validateUrl} />
        {isValid !== null && isValid === true && (
          <p data-testid="result" style={{ color: "green" }}>
            Valid Url
          </p>
        )}
        {isValid !== null && isValid === false && (
          <p data-testid="result" style={{ color: "red" }}>
            Invalid Url
          </p>
        )}
      </div>
    </div>
  );
}
export default URLValidator;
