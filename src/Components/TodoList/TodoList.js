import React, { useState } from "react";
import Form from "../Form/Form";

const styles = {
  container: {
    width: "600px",
    margin: "50px auto",
    padding: "20px",
    border: "2px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#007bff",
  },

  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },

  listItem: {
    padding: "12px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    backgroundColor: "#f8f8f8",
    fontSize: "16px",
    cursor: "pointer",
    userSelect: "none",
  },
  listRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  deleteButton: {
    padding: "10px 15px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default function TodoList() {
  const [todos, setTodos] = useState([]);

  function handleAddTodo(title) {
    if (!title.trim()) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      {
        id: Date.now(),
        title,
        done: false,
      },
    ]);
  }

  function handleDeleteTodo(id) {
    const todo = todos.filter((todo) => todo.id === id);

    const isDelete = window.confirm(
      `"${todo.title}" will be deleted. Are you sure?`,
    );

    if (isDelete) {
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    }
  }

  function handleToggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo List</h1>

      <Form onAddTodo={handleAddTodo} />

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.listRow}>
            <span
              onDoubleClick={() => handleToggleTodo(todo.id)}
              style={{
                ...styles.listItem,
                flex: 1,
                marginBottom: 0,
                textDecoration: todo.done ? "line-through" : "none",
                color: todo.done ? "#888" : "#000",
              }}
            >
              {todo.title}
            </span>

            <button
              style={styles.deleteButton}
              onClick={() => handleDeleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
