import { useEffect, useState } from "react";

const Multi = () => {
  const [count, setcount] = useState(0);
  const [second, setsecond] = useState(0);

  const handleCount = () => {
    setcount(count + 1);
  };

  useEffect(() => {
    console.log(`count Changed to ${count}`);
  }, [count]);

  useEffect(() => {
    let intervalId = setInterval(() => {
      console.log(`interval started`);
      setsecond((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log(`interval cleared`);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div>
      counter : {count}
      <button onClick={() => setcount(handleCount)}>click</button>
      <br />
      second : {second}
    </div>
  );
};

export default Multi;
