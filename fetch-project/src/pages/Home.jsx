import React, {useState} from 'react'

function Home() {
  const [text, setText] = useState ("Aizada")
  const [count, setCount] = useState(3)
  const [title, setTitle] = useState("")
  const [active, setActive] = useState(false)
  const [colors, setColors] =useState(["", "", ""])
  const [stop, setStop] = useState(0)
 
const Add = () => {
    const newColors = ["", "", ""];
    if (title.toLowerCase() === "blue" && stop === 0) {
      newColors[0] = "blue";
      setStop(1);
    } else if (title.toLowerCase() === "red" && stop === 1) {
      newColors[1] = "red";
      setStop(2);
    } else if (title.toLowerCase() === "yellow" && stop === 2) {
      newColors[2] = "yellow";
      setStop(0);
    }
    setColors(newColors);
    setTitle("");
  };

  function box() {
    setCount(count + 1)
    
  }
  

  return (
    <div>
      Home
      <h3>{text}</h3>
      <button onClick={()=> setText("Elvira")}>Send</button>
      <button onClick={()=> setText("Symbat")}>Send</button>
      <p>{count}</p>
      <button onClick={box}>Add</button>
      {active && <div className='block'></div>} <br />
      <button onClick={() => setActive(!active)}>{active ? "Close" : "Open" }</button> <br /><br />







      <input type="text" onChange={(e) => setTitle (e.target.value)} value={title} />
      <button onClick={Add}>Add</button> <br />
      <h4>{title}</h4>
<div className='border'>
    <div style={{width: "150px", height: "120px", border: "2px solid white", backgroundColor: colors [0]}}></div>
    <div style={{width: "150px", height: "120px", border: "2px solid white",  backgroundColor: colors [1]}}></div>
    <div style={{width: "150px", height: "120px", border: "2px solid white",  backgroundColor: colors [2] }}></div>
    </div>   
    </div>
 
  
  )
}

export default Home 
