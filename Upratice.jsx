import React, { useState } from 'react'

const Upratice = () => {
const [details, setDetails] = useState({count:0, name : ""});
function increment () {
    setDetails((prev)=> ({
        ...prev,
        count: prev.count + 1

    }));
}
console.log(details);
  return (
    <div>
        <input type = "text" onChange={(e)=>e.target.value}></input>
        <h1>{details.name} has clicked Counter: {details.count} times</h1>
        <button onClick={increment}>Click me</button>
    </div>
  )
}

export default Upratice
