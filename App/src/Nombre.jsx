import { useState } from "react"

function Nombre({enviar}) {
    const [name , setName]= useState("")

    return (
        <div>
            <input type="text" placeholder="Escriba nombre" onChange={(event)=>setName(event.target.value)}/>
            <button onClick={enviar(name)}>Mostrar Datos</button>
            <p>{name}</p>
        </div>
    )
}

export default Nombre