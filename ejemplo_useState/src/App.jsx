import { useState } from 'react'
import './App.css'
import InputText from './components/InputText'
import Button from './components/Button'

function App() {

  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);
  const Limpiar = () => {
    setNumero1(0);
    setNumero2(0);
    setResultado(0);
  }

  const Sumar = () => {
    let suma = parseInt(numero1) + parseInt(numero2);
    setResultado(suma);
  }

  const Resta = () => {
    let resta = parseInt(numero1) - parseInt(numero2);
    setResultado(resta);
  }

  const Multiplicar = () => {
    let Multiplicacion = parseInt(numero1) * parseInt(numero2);
    setResultado(Multiplicacion);
  }
  
  const Dividir = () => {
    let Division = parseInt(numero1) / parseInt(numero2);
    setResultado(Division);
  }

  const [task, setTask] = useState("");
  const [listado, setListado] = useState([]);

  const addTask = () => {
    if(task.trim() !== ""){
      setListado([...listado, task]);
      setTask("");
    }
  }

  const eliminarTarea = (index) => {
    setTask(listado.filter((tarea, i) => i !== index));

  }

  return (
    <>
      <h1>Sumatoria de dos numeros</h1>
      <InputText
      label="Ingrese el primer numero"
      value = {numero1}
      onChange={(e) => setNumero1(e.target.value)}
      type="number"
      /> 
      <InputText
      label="Ingrese el segundo numero"
      value = {numero2}
      onChange={(e) => setNumero2(e.target.value)}
      type="number"
      />
      <Button
      label = "Sumar"
      onClick={Sumar}
      />
      <Button
      label = "Restar"
      onClick={Resta}
      />
      <Button
      label = "Dividir"
      onClick={Dividir}
      />
      <Button
      label = "Multiplicar"
      onClick={Multiplicar}
      />
      <Button
      label = "Sumar"
      onClick={Limpiar}
      />
      <h2>Resultado: {resultado}</h2>



      <h1>To do List: </h1>

      <InputText
        label= "Ingrese una Tarea"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        type = "text"
      />
      <Button
        label={"Agregar Tarea"}
        onClick={addTask}
      />
      

      <ul>
        {listado.map((tarea, index) => (
          <li key={index}>{tarea} 
          <button onClick = {eliminarTarea(index)}>Eliminar</button>
          </li>
        ))}
      </ul>

      
    </>
  )
}

export default App
