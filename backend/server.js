const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Mohan@2005", // Replace with your password
  database: "taskmanager",
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
    return;
  }
  console.log("MySQL Connected!");
});

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// GET - Fetch all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// POST - Create a new task
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title || !description || !status) {
    return res.status(400).json({
      message: "Title, description and status are required",
    });
  }

  const sql =
    "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)";

  db.query(sql, [title, description, status], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Task added successfully",
      id: result.insertId,
    });
  });
});

// PUT - Update task status
app.put("/tasks/:id", (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  const sql = "UPDATE tasks SET status = ? WHERE id = ?";

  db.query(sql, [status, id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Task updated successfully",
    });
  });
});

// DELETE - Delete task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Task deleted successfully",
    });
  });
});

// Start Server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});