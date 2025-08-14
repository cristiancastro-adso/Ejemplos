import Resultado from "./Resultado"
import Tarjeta from "./Tarjeta"
import Saludo from "./Saludo"
import Tarjetica from "./tarjetica"
import Boton from "./Boton"
import Nombre from "./Nombre"
import Formulario from "./Fomulario"
import Recibir from "./Recibir"
import { useState } from "react"

function App() {

  const [nombre,setNombre]=useState("")
  const mostrarAlerta = () => {
    alert("boton presionado")
  }

  return (
    <div>
      <Nombre enviar={setNombre}/> 
      <Recibir nombre={nombre}/><hr /><br />
      <Formulario/> <hr /><br />
      <Boton onClick={mostrarAlerta}/> <hr /><br />
      <Tarjetica frutas={["uvas", "fresas", "mango"]}/> <hr /><br />
      <Saludo mensaje="hola"/> <hr /><br />
      <Tarjeta nombre="pedro" apellido="gomez" edad={25} habilidades={["futbol", "baile", "comer"]}/> <hr /><br />
      <Resultado nombre="ana"/>
    </div>
    
  )
}

export default App