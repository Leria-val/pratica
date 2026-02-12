import {useState, useEffect} from 'react';

function ListaUsuarios(){
    const [usuarios, setUsuarios] = useState([])
    const [carregando, setCarregando] = useState(true)

    useEffect(()=> {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(resposta => resposta.json())
        .then(dados => {
            setUsuarios(dados)
            setCarregando(false)
        })
    }, [])

    if(carregando){
        return
        <h3> CARREGNADO USUARIOS</h3>
    }

    return(
        <div>
            <h2> Usuarios da api</h2>
            <ul>
                {usuarios.map(usuario =>(
                    <li key={usuario.id}>
                    {usuario.name} - {usuario.email}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ListaUsuarios