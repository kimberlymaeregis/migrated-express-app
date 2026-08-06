//server.js
const express = require('express');
const cors = require('cors');
const path = require('path');

// In-memory "database"
let tasks = ['Learn Node.js', 'Build a server', 'Feel the pain of manual parsing'];

const app = express();
const PORT = 3000;
  
  // Middleware
  app.use(express.json()); //Parse JSON bodies(replace manual chunk collection!)
  app.use(cors()); //Enable CORS
  app.use(express.static(path.join(__dirname, 'public'))); //Serve static files (replace manual fs.readFile!)

// ... routes will go here ...
app.get('/api/tasks', (req, res) => {
  res.json(tasks); // Automatically sets Content-Type to application/json
});

app.post('/api/tasks', (req, res) => {
  const newTask =req.body.task; // Automatically parses by express.json() middleware!

  if (!newTask) {
    return res.status(400).json({ error: 'Task is required'});
  }

  tasks.push(newTask);
  console.log(`Task added: ${newTask}`);

  res.status(201).json({ message: 'Task created', task: newTask});
});

//404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Express server running at http://localhost:${PORT}`);
});


