let tasks = [];
let nextId = 1;

export const getAll = () => [...tasks];

export const create = (description) => {
  const task = { id: nextId++, description };
  tasks.push(task);
  return task;
};

export const remove = (id) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
};

export const reset = () => {
  tasks = [];
  nextId = 1;
};