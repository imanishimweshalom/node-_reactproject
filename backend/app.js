const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "stage",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to database:", err);
    return;
  }
  console.log("Connected to database");
});

app.get("/api/student", (req, res) => {
  const sql = "SELECT * FROM student";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
    return res.status(200).json(result);
  });
});

app.get("/api/student/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM student WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error fetching user:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
    return res.status(200).json(result);
  });
});

app.post("/api/student", (req, res) => {
  const { firstname, lastname, department, password } = req.body;

  const sql =
    "INSERT INTO student (firstname, lastname, department, password) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [firstname, lastname, department, password],
    (err, result) => {
      if (err) {
        console.error("Error creating user:", err);
        return res.status(500).json({ error: "Internal server error" });
      }
      return res.status(201).json({ message: "User inserted" });
    }
  );
});

app.put("/api/student/:id", (req, res) => {
  const { id } = req.params;
  const { firstname, lastname, department, password } = req.body;

  const sql =
    "UPDATE student SET firstname = ?, lastname = ?, department = ?, password = ? WHERE id = ?";

  db.query(
    sql,
    [firstname, lastname, department, password, id],
    (err, result) => {
      if (err) {
        console.error("Error updating user:", err);
        return res.status(500).json({ error: "Internal server error" });
      }
      return res.status(200).json({ message: "User updated" });
    }
  );
});

app.delete("/api/student/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM student WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
    return res.status(200).json({ message: "User deleted" });
  });
});

app.get("/", (req, res) => {
  res.send("Welcome to API portal");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});