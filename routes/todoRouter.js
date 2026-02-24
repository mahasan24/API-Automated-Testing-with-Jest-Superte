import { Router } from "express";
import { auth } from "../helper/auth.js";
import * as todoRepo from "../repository/todoRepository.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const tasks = await todoRepo.getAll();
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
});

router.post("/create", auth, async (req, res, next) => {
  try {
    const { task } = req.body;

    if (!task || !task.description) {
      return res.status(400).json({ error: "Task is required" });
    }

    if (task.description.length < 3) {
      return res.status(400).json({ error: "Description too short" });
    }

    const created = await todoRepo.create(task.description);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", auth, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await todoRepo.remove(id);

    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export { router };