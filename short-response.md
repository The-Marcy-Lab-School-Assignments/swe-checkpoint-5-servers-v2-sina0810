# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 3 points for each response's technical content and up to 3 points for writing quality. This assignment has 5 questions and is worth 18 points.

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: REST API Design

One of these endpoints follows the REST conventions while the other does not. First, identify them correctly. Then explain what REST stands for and provide at least 3 qualities that make an endpoint "RESTful".

1. `GET /api/movies/:id/reviews`
2. `GET /movies/writeReview`

**Your Answer:**
- The first one is the correct one  `GET /api/movies/:id/reviews` because it follows the REST rules. 
- It has an id so it refers to the specific movie.
- It uses `GET` which is the correct HTTP method. 
- The URL is a nouns not a verbs. 

- A REST stands for REpresentational State Transfer this is the rules for setting the HTTP and URLs so anyone can look at it can understand what it does without guessing. 

## Question 2: REST API Design

Complete the API contract below for a **Movie Review** app that lets users create, read, update, and delete reviews. We've provided the `GET /api/movies/:id/reviews` endpoint for you as an example:

- Method: `GET`
- Endpoint: 
- Request Body: None
- Description: Returns all reviews for the given movie

Your API contract must include:
* Get a single review for a particular movie by the review's id
* Post a review for a particular movie
* Update a review for a particular movie
* Delete a single review by the review's id

**Your Answer:**
- `GET /api/movies/:id/reviews/:reviewId`
- `POST /api/movies/:id/reviews`
- `Patch /api/movies/:id/reviews/:reviewId`
- `DELETE api/moviews/:id/reviews/:reviewId` 

## Question 3: MVC Architecture

What is the Model-View-Controller (MVC) architecture? Describe the responsibility of each layer. In an Express server, give a concrete example of logic that belongs in the **Model** and logic that belongs in the **Controller**, and explain why we separate them.

**Your Answer:**
- MVC is a way to organizing the code into 3 separate files, so each part only has to do one thing. It makes it easier for us to read the code. Instead of writing everything in one file, we split responsibilities. 

- Model is where the data lives, evey data is sorted in the Model. It's where only functions allowed to read/change it. It has no idea if the HTTP or (res, req) even exist. 

- View this is where the viewers can see. This is where the HTML display to the viewers. 

Controller this is like a middleman where it takes incoming request, tells the Model to do the work and send back an HTTP response with the right status code. 

This is an exmaple of Model: 
```JS
function update(id, updates) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  Object.assign(task, updates);
  return { ...task };
}
```

This is an example of controller:
```JS
function updateTask(req, res) {
  const id = Number(req.params.id);
  const updatedTask = taskModel.update(id, req.body);
  if (!updatedTask) {
    return res.status(404).json({ message: 'Task not found.' });
  }
  return res.status(200).json(updatedTask);
}
```

- We separate them because it's easier to understand them and we can test them separately to make sure the output is correct. 
- It would be so much eaiser to change one layer without having any impact on the other layers.  


## Question 4: In-Memory Data Stores

In simple applications, data is stored in a JavaScript array. What is the significant limitation of this approach compared to a real database?

**Your Answer:**
- The limitation is whenever the server restarts all the data is gone without any warning. JajsScript array lives inside the computer RAM (memory) and RAM only saves data temprary, it exists as long as the process is alive. The moment the server stops eveything gone with it. 

- A real database saves data inside the disk (hard drive) which is persistent storge. Even if the server restarts or crashes it will be saved because it's saved as files. 

## Question 5: Tracing a Request

A user visits a Task Manager app and clicks a button that sends a `PATCH /api/tasks/3` request with the body `{ "completed": true }`. The server prints a log capturing the request that includes the method, URL, request body, and date and time of the request. The database is updated and then the updated task is returned to the client `{ "id": 3, "title": "wash the car", "completed": true }`.

Trace the full path this request takes through the server. In order, describe each component of the server application involved to make the above scenario happen. Use proper technical terminology to describe each component and highlight any important data or messaging that travels between the components. 

**Your Answer:**

- First the HTTP server `PATCH /api/tasks/3` with a request body `{ "completed": true }` arrives at the server to create an object with (req, res). 

- Middleware runs because it was registered before the routes. 

- Then the express.json() parses the raw data and attaches it to req.body. 

- Then the Express matches the method and the URL. 

- In the Controller it will update the task. 

- In the Model it will find the id === 3 to mark it as completed. 

- Then the Controller recives the updated task and send the response with the status of 200. 

- Then finally the response sends to the client. 

