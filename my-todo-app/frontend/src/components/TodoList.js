import React from "react";
import { FaTrash, FaCheckCircle } from "react-icons/fa";
import "../App.css";

function TodoList({ todos, deleteTodo, toggleTodo }) {
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">Nenhuma tarefa adicionada.</p>
      ) : (
        todos.map((todo) => (
          <li
            key={todo._id}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            <div className="todo-info">
              <strong className="todo-title">{todo.title}</strong>
              {todo.description && (
                <p className="todo-description">{todo.description}</p>
              )}
            </div>

            <div className="todo-buttons">
              <button
                className={`complete-btn ${todo.completed ? "completed" : ""}`}
                onClick={() => toggleTodo(todo._id)}
                title={todo.completed ? "Desmarcar" : "Concluir tarefa"}
              >
                <FaCheckCircle />
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo._id)}
                title="Excluir tarefa"
              >
                <FaTrash />
              </button>
            </div>
          </li>
        ))
      )}
    </ul>
  );
}

export default TodoList;
