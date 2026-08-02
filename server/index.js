const express = require('express');
const path = require('path');

// TODO: Import your controllers from ./controllers/taskControllers.js


const app = express();

const taskControllers = require('./controllers/taskControllers');
const { create } = require('domain');

/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.

const logRoutes = (req, res, next) => {
    const currentTime = new Date().toLocaleTimeString();
    console.log(`${req.method}: ${req.originalUrl} - ${currentTime}`);
    next()
}
// TODO: Add the express.json() middleware to parse JSON request bodies.
app.use(logRoutes);
app.use(express.json())

// TODO: Serve the frontend/ folder as static assets using express.static()
app.use(express.static(path.join(__dirname, '../frontend')))

/////////////////////
// Endpoints
/////////////////////
app.get('/api/tasks', taskControllers.listTasks);
app.get('/api/tasks/:id', taskControllers.getTask);
app.post('/api/tasks', taskControllers.createTask);
app.patch('/api/tasks/:id', taskControllers.updateTask);
app.delete('/api/tasks/:id', taskControllers.deleteTask);


// TODO: Define RESTful endpoints for managing tasks.


const port = 8080;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
