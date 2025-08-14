function Tarjetica({frutas}){

    return(
        <div>
            <table>
                <thead>
                    <tr>
                        <th>nombre</th>
                    </tr>
                </thead>
                <tbody>
                        {
                        frutas.map((fruta) => (
                        <tr>
                            <td>{fruta}</td>
                        </tr>
                        )
                        )
                        
                        }
                </tbody>
            </table>
        </div>
    )
}

export default Tarjetica