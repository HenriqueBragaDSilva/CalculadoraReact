import { useState } from "react";
import "./App.css";
//--------------------------------------------------//
function App() {
  const [valor, setValor] = useState("");
//--------------------------------------------------//
function adicionar(num) {
  setValor(valor + num);
}
//--------------------------------------------------//
function limpar() {
  setValor("");
}
//--------------------------------------------------//
function calcular() {
  try {
    setValor(eval(valor));
  } catch {
    setValor("Erro");
  }
}
//--------------------------------------------------//
return (
<div className="containercalculadora">
  <h1>Calculadora 1.0</h1>
  <input type="text" value={valor} readOnly />
  <div className="botoes">
    <button onClick={() => adicionar("1")}>1</button>
    <button onClick={() => adicionar("2")}>2</button>
    <button onClick={() => adicionar("+")}>+</button>
    <button onClick={() => adicionar("3")}>3</button>
    <button onClick={() => adicionar("4")}>4</button>
    <button onClick={() => adicionar("-")}>-</button>
    <button onClick={() => adicionar("5")}>5</button>
    <button onClick={() => adicionar("6")}>6</button>
    <button onClick={() => adicionar("*")}>x</button>
    <button onClick={() => adicionar("7")}>7</button>
    <button onClick={() => adicionar("8")}>8</button>
    <button onClick={() => adicionar("/")}>÷</button>
    <button onClick={() => adicionar("9")}>9</button>
    <button onClick={() => adicionar("0")}>0</button>
    <button onClick={() => adicionar(".")}>,</button>
    
    <button onClick={calcular}>=</button>
    <button className="limpar" onClick={limpar}>C</button>
    </div>
    </div>
    );
  }
  //--------------------------------------------------//
  export default App;