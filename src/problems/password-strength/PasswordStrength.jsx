import React, { useState } from "react";
import "./styles.css";

// ✅ Export this so it can be tested
export const checkPasswordStrength = (pass) => {
  let level = "Weak Password";
  let criteria1 = pass.length >= 8;
  let criteria2 = /[A-Z]/.test(pass);
  let criteria3 = /[a-z]/.test(pass);
  let criteria4 = /[0-9]/.test(pass);

  let criteria5 = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(pass);

  let criteriaArray = [criteria1, criteria2, criteria3, criteria4, criteria5];
  let criteriaLength = criteriaArray.filter((ctr) => ctr === true).length;
  if (criteriaLength === 1) {
    level = "Level 1";
  } else if (criteriaLength === 2 || criteriaLength === 3) {
    level = "Level 2";
  } else if (criteriaLength === 4 || criteriaLength === 5) {
    level = "Level 3";
  }
  return level;
};

const PasswordStrength = () => {
  const [password, setPassword] = useState("");
  const [strengthLevel, setStrengthLevel] = useState(null);

  function handlePasswordSubmit() {
    setStrengthLevel(checkPasswordStrength(password));
  }

  function onInputChange(evt) {
    let pass = evt.target.value;
    setPassword(pass);
  }
  return (
    <div>
      <div>
        <h2>Password Strength Checker</h2>
        <input type="password" name="password" id="password" value={password} onChange={onInputChange} />
        <button type="button" onClick={handlePasswordSubmit}>
          Check Strength
        </button>
      </div>
      {strengthLevel && (
        <span>
          Strength: <b>{strengthLevel}</b>
        </span>
      )}
    </div>
  );
};

export default PasswordStrength;
