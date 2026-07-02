import React, { useState } from "react";

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "30px",
  },

  form: {
    display: "flex",
    gap: "10px",
    width: "500px",
  },

  input: {
    flex: 1,
    padding: "10px",
    fontSize: "16px",
    border: "2px solid #ccc",
    borderRadius: "5px",
    outline: "none",
  },

  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default function Form({ onAddTodo }) {
  const [title, setTitle] = useState("");

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  function handleSubmit(e) {
    e.preventDefault();
    onAddTodo(title);
    setTitle("");
  }

  return (
    <div>
      <section style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={handleTitleChange}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Add
          </button>
        </form>
      </section>
    </div>
  );
}
