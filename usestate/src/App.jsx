//import state
import { useState } from "react";

function App() {
  // js logic
  const [count, setcount] = useState(0);

  function handleIncrease() {
    setcount(count + 1);
  }

  console.log(count);
  return (
    <>
      {/* ui code */}
      <h1>count is : {count}</h1>
      <button onClick={handleIncrease}>Increase Count</button>
    </>
  );
}

export default App;
