import { useEffect, useState } from "react";

const Resize = () => {
  const [windowWidth, setwindowWidth] = useState(0);

  useEffect(() => { 
    const handleResize = () => {
      setwindowWidth((prev) => prev + window.innerWidth);
    };
    console.log("added event listener");
    window.addEventListener("resize", handleResize);

    return () => {
      console.log("removed event listener");
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div>Resize : {windowWidth}</div>;
};

export default Resize;
