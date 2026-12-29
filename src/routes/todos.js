import express from "express";
import requireKey from "../middleware/requireKey.js";

const router = express.Router();

let todos = [
  {
    id: 1,
    title: "Learn Express.js",
    done: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Build my first Todo API",
    done: true,
    createdAt: new Date().toISOString(),
  },
];

let nextId = 3;

router.get("/", (req, res) => {
  const { done } = req.query;

  let result = todos;

  if (done === "true") {
    result = todos.filter((todo) => todo.done);
  }

  if (done === "false") {
    result = todos.filter((todo) => !todo.done);
  }

  res.json(result);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  res.json(todo);
});

router.post("/", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || title.trim().length < 3) {
    return res.status(400).json({
      error: "Task title must contain at least 3 characters",
    });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    done: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  const { title, done } = req.body;

  if (title === undefined && done === undefined) {
    return res.status(400).json({
      error: "Provide a title or done value",
    });
  }

  if (
    title !== undefined &&
    (typeof title !== "string" || title.trim().length < 3)
  ) {
    return res.status(400).json({
      error: "Title must contain at least 3 characters",
    });
  }

  if (done !== undefined && typeof done !== "boolean") {
    return res.status(400).json({
      error: "Done must be true or false",
    });
  }

  if (title !== undefined) {
    todo.title = title.trim();
  }

  if (done !== undefined) {
    todo.done = done;
  }

  res.json(todo);
});

router.delete("/:id", requireKey, (req, res) => {
  const id = Number(req.params.id);

  const index = todos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  todos.splice(index, 1);

  res.status(204).end();
});

export default router;
