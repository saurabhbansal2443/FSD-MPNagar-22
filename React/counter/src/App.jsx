import React, { useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, increaseByValue } from "./Store/CounterSlice";

const App = () => {
  const count = useSelector((store) => store.counter.count);

  const dispatch = useDispatch();

  // const [counter, setCounter] = useState(0);
  // // let counter = 0
  // const minus = () => {
  //   setCounter(counter - 1);
  //   // counter = counter-1
  //  ` console.log(counter);`
  // };
  // const plus = () => {
  //   setCounter(counter + 1);
  //   // counter = counter+1
  //   console.log(counter);
  // };
  return (
    // <div
    //   style={{ display: "flex", justifyContent: "space-around", width: "20%" }}
    // >
    //   <button onClick={plus}>Plus</button>
    //   <h1>{counter}</h1>
    //   <button onClick={minus}>Minus</button>
    // </div>

    <div
      style={{ display: "flex", justifyContent: "space-around", width: "20%" }}
    >
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Plus
      </button>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        Minus
      </button>

      <button
        onClick={() => {
          dispatch(increaseByValue(10));
        }}
      >
        +10
      </button>
    </div>
  );
};

export default App;
