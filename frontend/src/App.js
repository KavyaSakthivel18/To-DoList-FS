
import './App.css';
import React, { useState, useEffect } from "react";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService"; // import API functions
import "./App.css"; // import CSS for styling

function App() {
  // ---------- STATE ----------
  const [todos, setTodos] = useState([]); // store list of todos
  const [title, setTitle] = useState(""); // input field
  const [editingId, setEditingId] = useState(null); // for editing mode

  // ---------- LOAD TODOS FROM BACKEND ----------
  const loadTodos = async () => {
    try {
      const response = await getTodos(); // call API
      setTodos(response.data); // save data in state
    } catch (error) {
      console.error("Error loading todos:", error);
    }
  };

  useEffect(() => {
    loadTodos(); // fetch todos on first render
  }, []);

  // ---------- ADD OR UPDATE TODO ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return; // prevent empty input

    try {
      if (editingId) {
        // --- UPDATE ---
        await updateTodo(editingId, { title, completed: false });
        setEditingId(null); // exit editing mode
      } else {
        // --- CREATE ---
        await createTodo({ title, completed: false });
      }
      setTitle(""); // clear input
      loadTodos(); // refresh list
    } catch (error) {
      console.error("Error saving todo:", error);
    }
  };

  // ---------- DELETE TODO ----------
  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      loadTodos(); // refresh list
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // ---------- EDIT TODO ----------
  const handleEdit = (todo) => {
    setTitle(todo.title);
    setEditingId(todo.id);
  };

  // ---------- TOGGLE COMPLETE ----------
  const toggleComplete = async (todo) => {
    try {
      await updateTodo(todo.id, { ...todo, completed: !todo.completed });
      loadTodos();
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  return (
    <div className="container">
      <h1>My Todo List</h1>

      {/* INPUT FORM */}
      <form onSubmit={handleSubmit} style={{ display: "flex", marginBottom: "20px" }}>
        <input
          type="text"
          className="todo-input"
          placeholder="Enter todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="todo-button">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {/* TODO LIST */}
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span
              className={todo.completed ? "completed" : ""}
              onClick={() => toggleComplete(todo)}
              style={{ cursor: "pointer" }}
            >
              {todo.title}
            </span>
            <div className="todo-actions">
              <button className="edit-btn" onClick={() => handleEdit(todo)}>
                ✏️
              </button>
              <button className="delete-btn" onClick={() => handleDelete(todo.id)}>
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
