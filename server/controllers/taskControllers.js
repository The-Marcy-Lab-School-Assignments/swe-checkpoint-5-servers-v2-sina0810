// TODO: Import the Task model
const taskModel = require('../models/taskModel')

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data (e.g. route parameters, query strings, request body)
//   - Call the appropriate Task model method
//   - Send the appropriate response with the correct status code

module.exports.createTask = (req, res) => {
  // Expects a request body with a title
  // If title is missing, send an error message with the appropriate status code
  // Otherwise, create the task and send it back with the appropriate status code
  const { title } = req.body

  if (!title || typeof title !== 'string'){
    return res.status(400).json( { message: 'Title is required and must be a string'})
  }

  const newTask = taskModel.create(title)

  return res.status(201).json(newTask);
};

module.exports.listTasks = (req, res) => {
  // Expects no request body
  // Get all tasks and send them with the appropriate status code
const tasks = taskModel.list()
return res.status(200).json(tasks);
};

module.exports.getTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // Find the task that matches the id
  // If the task is not found, send an error message with the appropriate status code.
  // Otherwise, send the task with the appropriate status code.
  const id = Number(req.params.id);

  const task = taskModel.find(id);

  if(!task){
    return res.status(404).json({ message: `Task with id ${id} not found`});
  }

  return res.status(200).json(task);
};

module.exports.updateTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // Expects a request body that may include title, completed, or both
  // If neither title nor completed is provided, send an error message with the appropriate status code
  // Find the task that matches the id
  // If the task is not found, send an error message with the appropriate status code
  // Otherwise, send the updated task

  const id = Number(req.params.id);
  const { title, completed } = req.body

  if (title !== undefined && typeof title !== 'string') {
    return res.status(400).json({ message: 'Title must be be a string'})
  }

  if (completed !== completed && typeof completed !== 'boolean') {
    return res.status(400).json({ message: "completed must be true or false"})
  }

  const updates = {}
  if (title !== undefined) updates.title = title
  if (completed !== undefined) updates.completed = completed;

  const updateTask = taskModel.update(id, updates);

  if (!updateTask) {
    return res.status(404).json({ message: `Task with ${id} not found`});
  }
  return res.status(200).json(updateTask)
};

module.exports.deleteTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // If the task is not found, send an error message with the appropriate status code
  // Otherwise, remove it from the "database" send the deleted task with the appropriate status code

  const id = Number(req.params.id);

  const deleteTask = taskModel.destroy(id)

  if (!deleteTask){
    return res.status(404).json({ message: `Task with id ${id} not found`});
  }

  return res.status(200).json(deleteTask)
};
