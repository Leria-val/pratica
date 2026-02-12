import {useState, useEffect} from "react";

function ContadorComTitulo(){
    const [contagem, setContagem] = useState(0);

    useEffect(()=> {
        document.title = `vc clicou ${contagem} vezes`;
    }, [contagem])

    return(
        <div>
            <p> Cliques: {contagem}</p>
            <button 
            onClick={()=> {
                setContagem ((c) => c + 1)
            }}> 
            Click here
            </button>
        </div>
    )

}

export default ContadorComTitulo