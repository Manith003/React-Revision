import { useEffect, useState } from "react";

const Time = () => {
  const [count, setcount] = useState(0);

  useEffect(() => {
    let interval = setInterval(() => {
      console.log("component is mounted in App.jsx");
      setcount((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log("component is unmounted in App.jsx");
      clearInterval(interval);
    };
  }, []);

  return <div>Second: {count}</div>;
};

export default Time;
