import React, { useState } from 'react';

function Todolist() {
  const [todos, setTodos] = React.useState(['Pravallika', 'Uma', 'Manaswi']);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo.trim() === '') return;
    setTodos([...todos, newTodo]);
    setNewTodo('');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="font-bold text-2xl text-center mb-4">Todolist</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter todo"
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {todos.map((t, index) => (
          <li
            key={index}
            className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todolist;
