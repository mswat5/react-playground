import { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);
  console.log("parent rere");
  return (
    <>
      <div>
        <button>count is {count}</button>
        <button onClick={() => setCount(count + 1)}>increment</button>
        <Child />
      </div>
    </>
  );
}

export default App;
