// A helper for generating unique IDs. Invoke it to generate the next unique id
let id = 1;
const getId = () => id++;

// TODO: Create an in-memory "database" array with 2-3 starter tasks.
// Each task should have an id (from getId), a title, and a completed
// field set to false.
const tasks = [
    { id: getId(), title: 'Learn Python', completed: false },
    { id: getId(), title: 'Built REST API', completed: false }, 
    { id: getId(), title: 'Write test cases for API', completed: false }
]



// TODO: Create a new task and add it to the array. Return the new task.
// New tasks always start with completed: false.
module.exports.create = (title) => {
const newTask = {title, id: getId(), completed: false}
tasks.push(newTask)
return { ...newTask };
};

// TODO: Return a copy of all tasks.
module.exports.list = () => {
return [ ...tasks ]
};

// TODO: Find and return a single task by its ID.
module.exports.find = (id) => {
const task = tasks.find((t) => t.id === id);

if (!task){
    return null
}
return { ...task}
};

// TODO: Update a task's title and/or completed status.
// The updates object may contain a title (string), a completed (boolean), or both.
// Return the updated task, or null if not found.
module.exports.update = (id, updates) => {
const task = tasks.find((t) => t.id === id);
if (!task) return null;

Object.assign(task, updates)
return { ...task }
};

// TODO: Remove a task from the array. Return the deleted task,
// or null if not found.
module.exports.destroy = (id) => {
const taskIndex = tasks.findIndex((t) => t.id === id);
if (taskIndex < 0){
    return null
} 
const [deletedTask] = tasks.splice(taskIndex, 1);
return deletedTask;
};
