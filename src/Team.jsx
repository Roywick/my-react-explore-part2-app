import { useState } from "react"

export default function Team(){
    const teamStyle ={
        border: '2px solid red',
        margin: '15px',
        padding: '15px',
        borderRadius: '15px'
    }

    const [team,setTeam]=useState(11);

    const addPlayer =()=>{

       const  newTeam = team+1;
        setTeam(newTeam)
    }
    const removePlayer =()=>{

    //    const  newTeam = team-1;
        setTeam(team-1)
    }

    return (
        <div style={teamStyle}>
        <h2>Players: {team}</h2>
        <button onClick={addPlayer}>Add Player</button>
        <button onClick={removePlayer}>Remove Player</button>
        </div>
    )
}