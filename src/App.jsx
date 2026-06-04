import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  function addTask(e) {
    e.preventDefault();

    if (text.trim() === "") return;

    if (editIndex !== null) {
      dispatch({
        type: "UPDATE",
        payload: {
          index: editIndex,
          value: text,
        },
      });

      setEditIndex(null);
    } else {
      dispatch({
        type: "ADD",
        payload: text,
      });
    }

    setText("");
  }

  const result = state.arr.map((item, ind) => (
    <li className="todo-item" key={ind}>
      <span>{item}</span>

      <div className="btn-group">
        <button
          className="edit-btn"
          onClick={() => {
            setText(item);
            setEditIndex(ind);
          }}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            dispatch({
              type: "DELETE",
              payload: ind,
            })
          }
        >
          Delete
        </button>
      </div>
    </li>
  ));

  return (
    <div className="todo">
      <h1> Redux Todo List </h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          value={text}
         placeholder=" Add a new task..."
          onChange={(e) => setText(e.target.value)}
        />

        <button className="add-btn">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <ul className="todo-list">{result}</ul>
    </div>
  );
}

export default App;