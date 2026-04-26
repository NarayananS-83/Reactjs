import React, { useState } from "react";

const UppercaseConverter = () => {
  const [text, setText] = useState("");

  return (
    <div>
      <h3>Uppercase</h3>
      <input
        type="text"
        placeholder="Enter Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>{text.toUpperCase()}</p>
    </div>
  );
};

export default UppercaseConverter;