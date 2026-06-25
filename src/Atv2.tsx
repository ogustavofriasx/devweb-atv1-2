export default function Atividade2({nome, idade, booleano}){

   const name = nome
   const age = idade
   const flag = booleano

    if (flag == true){
        return (
            <div className="App">
                <p>nome: {name}</p>
                {name === "arlindo cruz" && <input type="text" placeholder="Continue: 'Meu lugar, ....'"/>}
            </div>
        )
    }
    else{
        return (
            <div className="App">
                <p>idade: {age}</p>
            </div>
        )
    }
}