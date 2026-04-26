import React, { useState } from "react";

const EmailInput = () => {
  const [email, setEmail] = useState("");

  return (
    <div>
      <h3>Email</h3>
      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <p>{email === "" ? "Enter Email" : email}</p>
    </div>
  )
}
export default EmailInput