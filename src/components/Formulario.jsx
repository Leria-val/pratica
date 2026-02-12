import {useState} from "react";

function FormularioNome(){
    const [nome, setNome] = useState('')
    const [mensagem, setMensagem] = useState('')

    function handleSubmit (){
        if (nome.trim() == ''){
            setMensagem("Digite")
            return
        } 
        setMensagem(`Olá, ${nome}! bemvindo!`)
    }
    return (
        <div>
            <input
            type="text"
            placeholder="digite seu nome"
            value={nome}
            onChange={(e)=> setNome(e.target.value)}
            />
            <button OnClick={handleSubmit}>Enviar</button>
        {mensagem && <p>{mensagem}</p>}
        </div>
    )
}

export default FormularioNome