import React, { useState } from "react";

const EvenOdd = () => {
  const [number, setNumber] = useState("");

  return (
    <div>
      <h3>Even or Odd</h3>
      <input
        type="number"
        placeholder="Enter Number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <p>
        {number === ""
          ? ""
          : number % 2 === 0
          ? "Even"
          : "Odd"}
      </p>
    </div>
  );
};

export default EvenOdd;