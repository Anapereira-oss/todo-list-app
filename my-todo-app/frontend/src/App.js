import React, { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import api from "./services/api";

function App() {
  const [todos, setTodos] = useState([]);
  const [activeTab, setActiveTab] = useState("all"); // "all", "todo", "completed"

  // 🚫 Impede tradução automática
  useEffect(() => {
    document.documentElement.setAttribute("lang", "pt-br");
    document.documentElement.setAttribute("translate", "no");

    const meta = document.createElement("meta");
    meta.name = "google";
    meta.content = "notranslate";
    document.head.appendChild(meta);
  }, []);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await api.get("/todos");
        setTodos(response.data);
      } catch (error) {
        console.error("❌ Erro ao carregar tarefas:", error);
      }
    };
    fetchTodos();
  }, []);

  const addTodo = async (title, description) => {
    if (!title.trim()) return;
    try {
      const response = await api.post("/todos", { title, description });
      setTodos([...todos, response.data]);
    } catch (error) {
      console.error("❌ Erro ao adicionar tarefa:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
      console.error("❌ Erro ao deletar tarefa:", error);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id);
      const response = await api.put(`/todos/${id}`, {
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t._id === id ? response.data : t)));
    } catch (error) {
      console.error("❌ Erro ao atualizar tarefa:", error);
    }
  };

  // Filtra com base na aba ativa
  const filteredTodos = todos.filter((todo) => {
    if (activeTab === "todo") return !todo.completed;
    if (activeTab === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="App">
      <h1>📝 Minhas Tarefas</h1>

      <TodoForm addTodo={addTodo} />

      {/* --- ABAS --- */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
          onClick={() => setActiveTab("all")}
        >
          Todas
        </button>
        <button
          className={`tab-btn ${activeTab === "todo" ? "active" : ""}`}
          onClick={() => setActiveTab("todo")}
        >
          Pendentes
        </button>
        <button
          className={`tab-btn ${activeTab === "completed" ? "active" : ""}`}
          onClick={() => setActiveTab("completed")}
        >
          Concluídas
        </button>
      </div>

      {/* --- LISTA --- */}
      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;
