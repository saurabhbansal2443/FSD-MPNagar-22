import React, { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

const App = () => {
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
      <button onClick={()=>{}}>Plus</button>
      <h1>{0}</h1>
      <button onClick={()=>{}}>Minus</button>
    </div>
  );
};

export default App;
