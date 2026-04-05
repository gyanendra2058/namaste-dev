import React from "react";
import "./styles2.css";
import { useState, useEffect } from "react";
function TodoWithTimeout() {
  // Add your state variables here
  const [todoText, setTodoText] = useState("");
  const [todoList, setTodoList] = useState([]);

  // Add your useEffect for cleanup here

  // Add your helper functions here (formatTime, handleAddTodo, etc.)
  function handleInput(e) {
    const newTodoText = e.target.value;
    setTodoText(newTodoText);
  }

  function handleAddTodo() {
    if (todoText.trim() === "") {
      return;
    }
    setTodoList((prev) => prev.concat({ todoText, dateTime: new Date().getTime() }));

    setTodoText("");
  }

  function handleDeleteHandler(evt) {
    const currList = todoList.filter((todo) => todo.dateTime !== evt.dateTime);
    setTodoList(currList);
  }

  return (
    <div className="todo-container">
      <h1>Todo with Timer</h1>
      <div className="input-container">
        <input
          type="text"
          className="todo-input"
          data-testid="todo-input"
          placeholder="Enter todo"
          value={todoText}
          // Add your value and onChange handlers
          onChange={handleInput}
        />
        <button
          className="add-button"
          data-testid="add-button"
          // Add your onClick handler
          onClick={handleAddTodo}
        >
          Add
        </button>
      </div>
      <ul className="todo-list">
        {todoList.map((todoItem) => {
          return <TodoItem key={todoItem.dateTime} todoItem={todoItem} handleDelete={handleDeleteHandler} />;
        })}
      </ul>
    </div>
  );
}
function formatMinutesSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);

  // Use padStart(2, '0') to ensure two digits and add a leading zero if needed.
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return `${formattedMinutes}:${formattedSeconds}`;
}

function TodoItem({ todoItem, handleDelete }) {
  const [sec, setSec] = useState(0);
  const [intervalTimer, setIntervalTimer] = useState(null);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    return () => {
      // ← this is the "cleanup function"
      clearInterval(intervalTimer);
    };
  }, [intervalTimer]);
  function handleDeleteTodo() {
    handleDelete(todoItem);
  }

  function handleStart() {
    if (!running) {
      // start the interval timer
      const interval = setInterval(() => {
        setSec((prev) => prev + 1);
      }, 1000);
      setIntervalTimer(interval);
    } else {
      // cancel the timer.
      clearInterval(intervalTimer);
      setIntervalTimer(null);
    }

    setRunning(!running);
  }

  function handleReset() {
    clearInterval(intervalTimer);
    setIntervalTimer(null);
    setSec(0);
    setRunning(false);
  }

  return (
    <li data-testid="todo-item" className="todo-item">
      <span className="todo-text">{todoItem.todoText}</span>
      <div className="timer">{formatMinutesSeconds(sec)}</div>
      <div className="button-group">
        <button className={`timer-button ${running ? "pause" : "start"}`} onClick={handleStart}>
          {running ? "Pause" : "Start"}
        </button>
        <button className="timer-button reset" onClick={handleReset}>
          Reset
        </button>
        <button className="delete-button" onClick={handleDeleteTodo}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoWithTimeout;
