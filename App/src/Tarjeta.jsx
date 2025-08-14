function Tarjeta(props){

    return(
        <div>
            <p>{props.nombre}</p>
            <p>{props.apellido}</p>
            <p>{props.edad}</p>
            <p>{props.habilidades}</p>
            <ul>
                {props.habilidades.map(
                    (dato,posicion) => (
                        <li key={posicion}>{dato} </li>
                    )
                )}
            </ul>
        </div>

    )
}

export default Tarjeta