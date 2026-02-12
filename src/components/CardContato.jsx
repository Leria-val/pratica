function CardContato ({nome, endereco}) {
    return(
        <div 
        style = {{
            border:"1px solid #ccc",
            padding: '16px',
            margin: '8px',
            borderRadius: '8px'
        }}
        className="card">
        <h2>Contato</h2>
        <p> Nome: {nome}</p>
        <p> Endereco:{props.endereco}</p>
        
        </div >

    )
}

export default CardContato;