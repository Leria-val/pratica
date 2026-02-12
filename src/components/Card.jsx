function Card (props) {
    return(
        <div 
        style = {{
            border:"1px solid #ccc",
            padding: '16px',
            margin: '8px',
            borderRadius: '8px'
        }}
        className="card"> 
        <p> Nome: {props.nome}</p>
        <p> Idade:{props.idade}</p>
        <p> Curso:{props.curso}</p>
        <p> Bairro:{props.bairro}</p>

        </div >

    )
}

export default Card