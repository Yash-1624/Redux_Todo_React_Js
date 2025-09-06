import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTodo,
  updateTodo,
  deleteTodo,
  toggleTodo,
  clearCompleted,
  resetAll,
} from "./Features/todos/todoSlice";
import "./App.css";

/* Small presentational component for each todo row */
function TodoItem({ todo, onEdit, onDelete, onToggle }) {
  return (
    <li className="todo-item">
      <label className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
          {todo.text}
        </span>
      </label>

      <div className="todo-actions">
        <button className="btn edit" onClick={() => onEdit(todo)}>
          ✏️
        </button>
        <button className="btn delete" onClick={() => onDelete(todo.id)}>
          🗑️
        </button>
      </div>
    </li>
  );
}

export default function App() {
  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleAddOrUpdate = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (editingId) {
      dispatch(updateTodo({ id: editingId, text: trimmed }));
      setEditingId(null);
    } else {
      dispatch(addTodo(trimmed));
    }
    setText("");
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditingId(todo.id);
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
    if (editingId === id) {
      setEditingId(null);
      setText("");
    }
  };

  const remaining = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - remaining;

  return (
    <div className="app">
      <div className="card">
        <h1>📝 Redux Todo</h1>
        <p className="subtitle">Simple Create • Update • Delete • Toggle</p>

        <div className="input-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new task..."
            onKeyDown={(e) => e.key === "Enter" && handleAddOrUpdate()}
          />
          <button className="btn primary" onClick={handleAddOrUpdate}>
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        {todos.length === 0 ? (
          <div className="empty">No tasks yet — add your first task ✨</div>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggle={(id) => dispatch(toggleTodo(id))}
              />
            ))}
          </ul>
        )}

        <div className="footer">
          <div className="counts">{remaining} left • {completedCount} done</div>

          <div className="footer-actions">
            <button
              className="btn"
              onClick={() => dispatch(clearCompleted())}
              disabled={completedCount === 0}
            >
              Clear Completed
            </button>

            <button
              className="btn danger"
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all tasks?")) {
                  // This dispatch is handled by the builder in extraReducers
                  dispatch(resetAll());
                }
              }}
              disabled={todos.length === 0}
            >
              Reset All
            </button>
          </div>
        </div>

        <div className="hint">Tip: Click checkbox to toggle. Use Edit to modify a task.</div>
      </div>
    </div>
  );
}
