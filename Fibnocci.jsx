import React, { useState, useRef } from "react";
import "./Fibnocci.css";
function Fibnocci() {
  const [series, setSeries] = useState([]);  
  const timer = useRef(null);

  const start = () => {
    if (timer.current) return; 

    let a = 0;
    let b = 1;

    timer.current = setInterval(() => {
      setSeries((prev) => {
        if (prev.length === 0) {
          return [a]; 
        }

        if (prev.length === 1) {
          return [a, b];
        }

        const next = a + b;
        a = b;
        b = next;

        return [...prev, next];
      });
    }, 1000);
  };

  const stop = () => {
    clearInterval(timer.current);
    timer.current = null;
  };

  const sum = series.reduce((acc, val) => acc + val, 0);


  return (
    <div id = "container">
      <h1>Fibonacci Series</h1>
      <div id ="buttons"> 
      <button id = "startbutton" onClick={start}>Start</button>
      <button id = "stopbutton" onClick={stop}>Stop</button>
</div>

      <p>{series.join(" , ")}</p>
      <p>Sum of the series: {sum}</p>

    </div>
  );
}

export default Fibnocci;