import {useState} from "react";


function Contador () {
    const [contagem, setContagem] = useState(0)
    return(
        <div>
            <h2> Contador: {contagem}</h2>
            <button onClick={() => setContagem(contagem = 1)}>
            incrementar
            </button>
       
        </div >

    )
}

export default Contador;