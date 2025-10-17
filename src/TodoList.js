import { useState } from "react";

function TodoList() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    
    const addTask = () => {
        if (task.trim() === "") return;
        const newTask = { id: Date.now(), text: task, done: false };
        setTasks([...tasks, newTask]);
        setTask("");
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

return (
    <div style={styles.container}>
      <h2>To-Do List</h2>

      {/* Input for new task */}
      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
        style={styles.input}
      />
      <button onClick={addTask} style={styles.button}>Add</button>

      {/* List of tasks */}
      <ul style={styles.list}>
        {tasks.map((t) => (
          <li key={t.id} style={styles.item}>
            <span
              onClick={() => toggleTask(t.id)}
              style={{
                textDecoration: t.done ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {t.text}
            </span>
            <button onClick={() => deleteTask(t.id)} style={styles.delete}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    background: "#f9f9f9",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  input: {
    padding: "8px",
    width: "70%",
    marginRight: "10px",
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer",
  },
  list: {
    marginTop: "20px",
    listStyle: "none",
    padding: 0,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  delete: {
    marginLeft: "10px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default TodoList;