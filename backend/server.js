const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const jwt = require("jsonwebtoken");
const authMiddleware = require("./middleware/authMiddleware");



const app = express();

app.use(cors());
app.use(express.json());

const bcrypt = require("bcryptjs");


/* ---------- CRUD APIs ---------- */

// CREATE
app.post("/users", (req, res) => {
  const { name, email, age , password } = req.body;

  const sql = "INSERT INTO users (name, email, age , password) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, age, password], (err, result) => {
    if (err) return res.send(err);
    res.send("User added successfully");
  });
});

// READ
app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

// UPDATE
app.put("/users/:id", (req, res) => {
  const { name, email, age, password } = req.body;
  const id = req.params.id;

  const sql = "UPDATE users SET name=?, email=?, age=? WHERE id=?";
  db.query(sql, [name, email, age, id,password], (err, result) => {
    if (err) return res.send(err);
    res.send("User updated successfully");
  });
});

// DELETE
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM users WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.send(err);
    res.send("User deleted successfully");
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});



app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    // 🔐 password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hashedPassword], (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "DB error" });
      }
      res.json({ message: "Signup successful" });
    });
  } catch (err) {
    res.status(500).json({ message: "Hashing error" });
  }
});





app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "DB error" });

    if (result.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = result[0];

    // 🔑 compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    // 🔑 JWT token create
    const token = jwt.sign(
      { id: user.id, email: user.email },
      "SECRET_KEY",          // env file-la store panna best
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful",token, user : { id: user.id, name: user.name, email: user.email }});
  });
});



app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected data",
    user: req.user
  });
});

