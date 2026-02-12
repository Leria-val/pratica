import { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import NaoEncontrado from './pages/NaoEncontrado';
import Sobre from './pages/Sobre';





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
       
      <NavBar>
        <Routes>
          <Route path="/" element ={<Home/>}/>
          <Route path="/Sobre" element ={<Sobre/>}/>
          <Route path="/*" element ={<NaoEncontrado/>}/>
          
        </Routes>
      </NavBar>
   
      </BrowserRouter>
    </>
  )
}

export default App



   {/*
      <Card 
      nome="sisisi" 
      idade="5" 
      curso="resposteria" 
      bairro="Palhoca"/>
      <CardContato />
      <CardContato/>       
    <Botao/>
    <Exemplo/>
    <Contador/>
    <FormularioNome/>
    <ListaUsuarios/>
    <ContadorComTitulo/>*/}