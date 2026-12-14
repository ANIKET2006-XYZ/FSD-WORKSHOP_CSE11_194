import express from "express";
import cors from "cors";

const app = express();
const port = 3003;

app.use(cors());
app.use(express.json());

const users = [
  {
    id: 1,
    name: "Aniket",
    email: "aniket@example.com",
    password: "123456"
  }
];

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Signup server is running"
  });
});

app.get("/users", (req, res) => {
  res.status(200).json({
    message: "Users fetched successfully",
    userData: users
  });
});

app.post("/users", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email and password are required"
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters"
    });
  }

  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    return res.status(400).json({
      message: "Email already exists"
    });
  }

  const newUser = {
    id: users.length + 1,
    name: name,
    email: email,
    password: password
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser
  });
});

app.listen(port, () => {
  console.log(`Signup server running on http://localhost:${port}`);
});