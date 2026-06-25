export default function Pergunta(par){

  const title = "titulo de pergunta shallalalala"
  const flag = true

  //fica limitado dessa forma, pois nao podemos alterar
  const num = par.par
  const num2 = par.par2

  if (flag == true){
    return (
      <div className="App">
        <h1>tituloaaa</h1>
        <p>faça a pergunta</p>
        <p>{num} e {num2}</p>
      </div>
    )
  }
  else{
    return (
      <div className="App">
        <h1>Titulo2</h1>
        <p>faça a pergunta</p>
      </div>
    )
  }

}