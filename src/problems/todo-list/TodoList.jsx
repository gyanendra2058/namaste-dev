import React from "react";
import "./styles.css";
import { useState, useEffect } from "react";
function TodoList() {
  const [todoText, setTodoText] = useState("");
  const [todoList, setTodoList] = useState([]);
  console.log("Rendering TodoList");
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  function handleInput(e) {
    const newTodoText = e.target.value;
    setTodoText(newTodoText);
  }

  function handleAddTodo() {
    if (todoText !== "") {
      setTodoList((prev) => prev.concat({ todoText, dateTime: new Date().getTime() }));
      setTodoText("");
    }
  }

  function handleDeleteTodo(evt) {
    const currList = todoList.filter((todo) => todo.dateTime !== evt.dateTime);
    setTodoList(currList);
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      {/* write code here */}
      <h1>Todo List</h1>
      <div>
        <input placeholder="Enter todo" type="text" value={todoText} name="todoText" onChange={handleInput} />
        <button type="button" onClick={handleAddTodo}>
          Add
        </button>
      </div>

      {/* Rendered list */}

      <ul>
        {todoList.map((todoItem) => {
          return <TodoItem key={todoItem.dateTime} todoItem={todoItem} handleDeleteCB={handleDeleteTodo} />;
        })}
      </ul>
    </div>
  );
}

function TodoItem({ id, todoItem, handleDeleteCB }) {
  console.log("Rendering TodoItem");

  const [isChecked, setIsChecked] = useState(false);
  function handleOnCheck() {
    setIsChecked(!isChecked);
  }

  function handleDelete() {
    handleDeleteCB(todoItem);
  }
  return (
    <li key={id} style={{ margin: "10px 0px" }}>
      <input type="checkbox" name="" onChange={handleOnCheck} checked={isChecked} />
      <span className={isChecked ? "strikethrough" : ""}>{todoItem.todoText}</span>
      <button type="button" onClick={handleDelete}>
        Delete
      </button>
    </li>
  );
}

export default TodoList;
