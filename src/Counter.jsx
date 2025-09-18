import { useState } from "react"

export default function Counter(){
    
    const [count,setCount]=useState(0);

    const addHandler = () =>{
        const newCount = count +1;
        setCount(newCount)
    }

    const reduceHandler =()=>{
        const reduceCount =count-1;
        setCount(reduceCount)
    }
    return (
        <div style={{border: '2px solid green'}}>
            <h2>Counter: {count}</h2>
            <button onClick={addHandler}>Add</button>
            <button onClick={reduceHandler}>Reduced</button>
        </div>
    )
}