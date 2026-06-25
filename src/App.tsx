import { useState, useEffect } from 'react'
import logo from './logo.svg'
import './App.css'
import Pergunta from './Pergunta.tsx'
import Atividade2 from './Atv2.tsx'

function App() {
  const [count, setCount] = useState(0)

  //useEffect(() => {
    //console.log("useEffect INICIADO")
   // alert("aaaaaaaaaaaaaaaaaaa")
  //}, [])


  return (
    <div className="App">
        <div className="text_test">HELLO WORLD</div>
        <Atividade2 nome="gustavo" idade="25" booleano={false}/>
    </div>
  )
}

function ButtonState(){
  const [title, setTitle] = useState("tituloInicial")
  const [count, setCount] = useState(0)

  const updateTitleClicked = () => {
    setTitle("tituloAtualizadoooooooo")
  }

  const updateCountClicked = () => {
    setCount(count + 1)
  }

  return(
    <div>
      <p>title: {title}</p>
      <p>counter: {count}</p>
      <button onClick={updateTitleClicked}>update title</button>
      <button onClick={updateCountClicked}>update count</button>
    </div>
  )
}

function AddCorrecao(){
  return(
    <div>
      <form>
        <label>Insira a correção aqui</label>
        <input type="text" name="correcao" />
      </form>
    </div>
  )
}

export default App
