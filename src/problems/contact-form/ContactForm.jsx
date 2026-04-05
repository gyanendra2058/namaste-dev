import React, { useState } from "react";
import "../../styles.css";

function ContactForm() {
  const [errMsg, setErrMsg] = useState({});
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [msgInput, setMsgInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  function validateEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
  }

  function handleSubmit() {
    console.log(nameInput, emailInput, msgInput);
    const newErrors = {};

    if (nameInput === "") {
      newErrors.name = "Name is required";
    }
    if (emailInput === "") {
      newErrors.email = "Email is required";
    } else {
      if (!validateEmail(emailInput)) newErrors.email = "Invalid email format";
    }
    if (msgInput === "") {
      newErrors.msg = "Message is required";
    }
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true); // Output: Error is empty
    } else {
      setErrMsg(newErrors);
    }
  }

  function handleNameChange(evt) {
    const name = evt.target.value;
    setNameInput(name);
  }

  function handleEmailChange(evt) {
    const name = evt.target.value;
    setEmailInput(name);
  }

  function handleMsgChange(evt) {
    const name = evt.target.value;
    setMsgInput(name);
  }

  return (
    <div>
      {!submitted ? (
        <form>
          <div id="name_grp" style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="name"> Name:</label>
            <input type="text" name="" id="name" value={nameInput} onChange={handleNameChange} />
            <span id="name_validation" style={{ color: "red" }}>
              {errMsg.name}
            </span>
          </div>
          <div id="email_grp" style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="email"> Email:</label>
            <input type="text" name="" id="email" value={emailInput} onChange={handleEmailChange} />
            <span id="email_validation" style={{ color: "red" }}>
              {errMsg.email}
            </span>
          </div>
          <div id="msg_grp" style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="msg"> Message:</label>
            <input type="text" name="" id="msg" onChange={handleMsgChange} value={msgInput} />
            <span id="msg_validation" style={{ color: "red" }}>
              {errMsg.msg}
            </span>
          </div>
          <button type="button" onClick={handleSubmit}>
            Submit
          </button>
        </form>
      ) : (
        <div>Thank you, {nameInput}!</div>
      )}
    </div>
  );
}

export default ContactForm;
