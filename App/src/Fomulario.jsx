import { useState } from "react"

function Formulario() {
    const [name , setName]= useState("")
    const [Lname, setLname]= useState("")
    const [direccion, setDireccion]= useState("")
    const [num, setNum]= useState("")

    return (
        <div id="Contenedor">
            <h1>Formulario</h1>
            <form>
            <input type="text" placeholder="Escriba nombre" onChange={(event)=>setName(event.target.value)}/>
            <p>{name}</p>
            <input type="text" placeholder="Escriba Apellido" onChange={(event)=>setLname(event.target.value)}/>
            <p>{Lname}</p>
            <input type="text" placeholder="Escriba Direccion" onChange={(event)=>setDireccion(event.target.value)}/>
            <p>{direccion}</p>
            <input type="text" placeholder="Escriba Telefono" onChange={(event)=>setNum(event.target.value)}/>
            <p>{num}</p>
            </form>
        </div>
    )
}

export default Formulario