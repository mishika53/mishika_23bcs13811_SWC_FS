import React from "react";

import { useState } from "react";

function Card() {
  const [value, setValue] = useState(10);
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);

    if (newClicks % 3 === 0) {
      setValue((prev) => prev * 2);
    }
  };

  return (
    <div>
      <h2>Value: {value}</h2>
      <p>Clicks: {clicks}</p>

      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}
export default Card;