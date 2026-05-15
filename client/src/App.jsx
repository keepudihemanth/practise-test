import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:3000/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {

    if (!text.trim()) return;

    await axios.post("http://localhost:3000/todos", {
      text
    });

    setText("");

    fetchTodos();
  };

  const deleteTodo = async (id) => {

    await axios.delete(`http://localhost:3000/todos/${id}`);

    fetchTodos();
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Todo App with features</h1>

      <input
        type="text"
        placeholder="Enter todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTodo}>
        Add
      </button>

      {
        todos.map(todo => (
          <div key={todo.id}>

            <p>{todo.text}</p>

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default App;