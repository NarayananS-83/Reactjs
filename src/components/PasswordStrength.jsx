import React, { useState } from "react";

const PasswordStrength = () => {
  const [password, setPassword] = useState("");

  return (
    <div>
      <h3>Password</h3>
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <p>{password.length < 6 ? "Weak" : "Strong"}</p>
    </div>
  )
}

export default PasswordStrength