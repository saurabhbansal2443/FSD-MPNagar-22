import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>{count}</h1>
      <Child count={count} setCount={setCount} />
    </div>
  );
};

export default App;

function Child({ count, setCount }) {
  return (
    <button
      onClick={() => {
        setCount(count + 1);
      }}
    >
      Increase
    </button>
  );
}
