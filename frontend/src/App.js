import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchTodos = () => {
    axios.get(`${API}/todos`)
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = () => {
    if (!input.trim()) return;
    axios.post(`${API}/todos`, { text: input })
      .then(res => {
        setTodos(prev => [res.data, ...prev]);
        setInput('');
      })
      .catch(err => console.error(err));
  };

  const deleteTodo = (id) => {
    axios.delete(`${API}/todos/${id}`)
      .then(() => {
        setTodos(prev => prev.filter(t => t._id !== id));
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h1>📝 MERN To-Do List</h1>
      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter a todo..."
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo._id} className="todo-item">
            <span>{todo.text}</span>
            <button className="del-btn" onClick={() => deleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
