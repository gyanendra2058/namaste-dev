import { useState } from "react";
import "./styles.css";

function AutoSaveForm() {
  const getSaved = () => {
    const saved = localStorage.getItem("autosave");
    return saved ? JSON.parse(saved) : { name: "", email: "", message: "" };
  };

  const [name, setName] = useState(() => getSaved().name);
  const [email, setEmail] = useState(() => getSaved().email);
  const [msg, setMsg] = useState(() => getSaved().message);

  const handleNameChange = (evt) => {
    const value = evt.target.value;
    if (value.trim() === "") return;
    localStorage.setItem("autosave", JSON.stringify({ ...getSaved(), name: value }));
    setName(value);
  };

  const handleEmailChange = (evt) => {
    const value = evt.target.value;
    if (value.trim() === "") return;
    localStorage.setItem("autosave", JSON.stringify({ ...getSaved(), email: value }));
    setEmail(value);
  };

  const handleMsgChange = (evt) => {
    const value = evt.target.value;
    if (value.trim() === "") return;
    localStorage.setItem("autosave", JSON.stringify({ ...getSaved(), message: value }));
    setMsg(value);
  };

  const handleClear = () => {
    setName("");
    setEmail("");
    setMsg("");
    localStorage.setItem("autosave", JSON.stringify({ name: "", email: "", message: "" }));
  };

  return (
    <div>
      <h1>Auto Save Form</h1>
      <form className="form">
        <label>Name: </label>
        <input type="text" name="name" data-testid="form-input" value={name} onChange={handleNameChange} />
        <br />
        <br />
        <label>Email: </label>
        <input type="email" name="email" data-testid="form-email" value={email} onChange={handleEmailChange} />
        <br />
        <br />
        <label>Message: </label>
        <textarea data-testid="form-message" value={msg} onChange={handleMsgChange} />
        <br />
        <br />
        <button type="button" data-testid="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </form>
    </div>
  );
}

export default AutoSaveForm;
