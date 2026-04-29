let tasks = require("../models/taskModel");

// GET all tasks
exports.getAllTasks = (req, res) => {
  res.json(tasks);
};

// GET single task
exports.getTaskById = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).send("Task not found");
  res.json(task);
};

// CREATE task
exports.createTask = (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
};

// UPDATE task
exports.updateTask = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).send("Task not found");

  task.title = req.body.title || task.title;
  task.completed = req.body.completed ?? task.completed;

  res.json(task);
};

// DELETE task
exports.deleteTask = (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.send("Task deleted");
};