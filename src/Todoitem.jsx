import { useState } from 'react';
import { TrashIcon, PencilIcon } from '@heroicons/react/16/solid'

export default function TodoItem({ tarea, toggleComplete, eliminarTarea, editarTarea }) {
  const [editando, setEditando] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.texto);

  const guardarEdicion = () => {
    if (nuevoTexto.trim() !== "") {
      editarTarea(tarea.id, nuevoTexto);
      setEditando(false);
    }
  };

  return (
    <div className="flex items-center gap-3 p-3 shadow-md rounded">
      <div className="flex-1">
        {editando ? (
          <input
            className="w-full p-1 border rounded"
            value={nuevoTexto}
            onChange={e => setNuevoTexto(e.target.value)}
            onBlur={guardarEdicion}
            onKeyDown={e => { if (e.key === 'Enter') guardarEdicion(); }}
            autoFocus
          />
        ) : (
          <span
            className={`${tarea.completada ? 'line-through text-gray-400' : ''}`}>
            {tarea.texto}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <input
          className="cursor-pointer w-5 h-5"
          type="checkbox"
          checked={tarea.completada}
          onChange={() => toggleComplete(tarea.id)}
        />
        <button onClick={() => setEditando(true)}>
          <PencilIcon className="w-5 h-5 text-gray-400 hover:text-blue-500" />
        </button>
        <button onClick={() => eliminarTarea(tarea.id)}>
          <TrashIcon className="w-5 h-5 text-gray-400 hover:text-red-500" />
        </button>
      </div>
    </div>
  )
}