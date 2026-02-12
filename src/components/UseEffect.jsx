import {useEffect} from "react";

function useEffect(){
    const valor = 0;

useEffect(() => {
    //um codigo que roda como efeito colateral
}, [dependencias]);

useEffect (() => {
    console.log ("componente montado")
},[]);

useEffect (() => {
    console.log("valor mudou : ", valor);
}, [valor]);

useEffect (() => {
    console.log ("renderizou")
})

return(
    <div> 
        <p> useEffect em uso</p>
    </div>
)
}

export default useEffect