const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let todos = [];
app.put("/todos/:id", (req, res) => {

  const id = parseInt(req.params.id);

  todos = todos.map(todo => {

    if (todo.id === id) {
      return {
        ...todo,
        text: req.body.text
      };
    }

    return todo;
  });

  res.json({
    message: "Todo updated"
  });
});
app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const todo = {
    id: Date.now(),
    text: req.body.text
  };

  todos.push(todo);

  res.json({
    message: "Todo added"
  });
});

app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  todos = todos.filter(todo => todo.id !== id);

  res.json({
    message: "Todo deleted"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});