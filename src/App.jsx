import { useState } from 'react';
import TodoItem from './Todoitem';  


export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState(""); 

  const agregarTarea = () => {
    if (input.trim() === "") return;
    setTareas([
      ...tareas,
      {
        id: Date.now(),
        texto: input,
        completada: false
      }
    ]);
    setInput("");
  };


  const toggleComplete = (id) => {
    setTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, texto: nuevoTexto } : tarea
    ));
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };
    

  console.log(tareas.map(tarea => tarea.texto));

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className='text-3xl font-bold mb-5 text-center'>MI LISTA DE TAREAS REACT</h1>
      <div className='flex gap-3 mb-4'>
        <input
          className='flex-1 p-3 border shadow-md rounded'
          type="text"
          value={input}
          placeholder="Nueva tarea"
          onChange={e => setInput(e.target.value)}
          
        />
        <button
          className='bg-blue-500 text-white px-4 py-2 rounded'
          onClick={agregarTarea}
        >Agregar Tarea</button>
      </div>
      <div className=''>

   
    {tareas.map((tarea) => (
      <TodoItem
        key={tarea.id}
        tarea={tarea}
        toggleComplete={toggleComplete}
        eliminarTarea={eliminarTarea}
        editarTarea={editarTarea} // <-- pasa la función aquí
      />
    ))}

      </div>
    </div>
  );
}