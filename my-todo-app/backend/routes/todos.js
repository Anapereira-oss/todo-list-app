const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// ✅ GET todas as tarefas
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST criar nova tarefa
router.post("/", async (req, res) => {
  const { title, description } = req.body;
  try {
    const newTodo = new Todo({ title, description });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ PUT atualizar tarefa (toggle completed)
router.put("/:id", async (req, res) => {
  const { completed, title, description } = req.body;
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Tarefa não encontrada" });

    if (completed !== undefined) todo.completed = completed;
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;

    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ DELETE tarefa
router.delete("/:id", async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTodo) return res.status(404).json({ error: "Tarefa não encontrada" });
    res.json({ message: "Tarefa deletada com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
