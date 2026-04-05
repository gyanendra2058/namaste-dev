import React, { useRef, useState } from "react";
import "./styles.css";
const columns = ["todo", "in-progress", "completed"];

export default function KanbanBoard() {
  const [list, setList] = useState({ todo: [], "in-progress": [], completed: [] });

  const inputRef = useRef(null);

  const addTask = () => {
    const taskName = inputRef.current.value;
    if (taskName === "") {
      return;
    }
    setList((prev) => {
      return {
        ...prev,
        todo: [...prev.todo, { name: taskName, id: new Date().getTime(), status: "todo" }],
      };
    });
    inputRef.current.value = "";
  };

  const handleOnupdateTask = (id, editName) => {
    // find the task from the list and update it
    setList((prev) => {
      const nextState = { ...prev };

      // 2. Iterate through each key
      Object.keys(nextState).forEach((key) => {
        // 3. Replace the array with a new one containing the updated item
        nextState[key] = nextState[key].map((item) => (item.id === id ? { ...item, name: editName } : item));
      });

      return nextState;
    });
  };

  const moveTask = (id, direction) => {
    setList((prev) => {
      // Find which column has the task
      let sourceColumn = null;
      let moveItem = null;

      for (const col of columns) {
        const found = prev[col].find((item) => item.id === id);
        if (found) {
          sourceColumn = col;
          moveItem = found;
          break;
        }
      }

      if (!moveItem) return prev;

      // Determine target column
      let targetColumn = sourceColumn;
      if (direction === "right") {
        if (sourceColumn === "todo") targetColumn = "in-progress";
        else if (sourceColumn === "in-progress") targetColumn = "completed";
      } else if (direction === "left") {
        if (sourceColumn === "in-progress") targetColumn = "todo";
        else if (sourceColumn === "completed") targetColumn = "in-progress";
      }

      if (targetColumn === sourceColumn) return prev;

      return {
        ...prev,
        [sourceColumn]: prev[sourceColumn].filter((item) => item.id !== id),
        [targetColumn]: [...prev[targetColumn], { ...moveItem, status: targetColumn }],
      };
    });
  };
  const deleteTask = (id) => {
    // find the list key;
    setList((prev) => {
      const nextState = { ...prev };
      for (let [k, v] of Object.entries(nextState)) {
        if (v.find((v) => v.id === id)) {
          nextState[k] = nextState[k].filter((val) => val.id !== id);
          break;
        }
      }
      return nextState;
    });
  };

  return (
    <div>
      <h2>Kanban Board</h2>
      <input ref={inputRef} data-testid="task-input" placeholder="Enter task" className="inputBox" />
      <button data-testid="add-task-button" className="addTaskBtn" onClick={addTask}>
        Add Task
      </button>
      <div className="kanban-board">
        {columns.map((col) => (
          <div key={col} className="column" data-testid={`column-${col}`}>
            <h4>{col.replace("-", " ").toUpperCase()}</h4>

            {list[col].map((task) => {
              return (
                <Task
                  key={task.id}
                  task={task}
                  onUpdateTask={handleOnupdateTask}
                  onMove={moveTask}
                  onDelete={deleteTask}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const Task = ({ task, onUpdateTask, onMove, onDelete }) => {
  const [edit, setEdit] = useState(false);
  const nameRef = useRef(null);
  const handleShiftLeft = () => {
    onMove(task.id, "left");
  };
  const handleShiftRight = () => {
    onMove(task.id, "right");
  };

  const handleEdit = () => {
    setEdit(!edit);
  };
  const handleDoneEdit = () => {
    if (nameRef.current.value === "") return;
    onUpdateTask(task.id, nameRef.current.value); // Read from ref when done
    setEdit(false);
  };

  return (
    <div className="task-card" id={task.id}>
      {edit ? (
        <input
          data-testid={`task-title-edit-${task.id}`}
          type="text"
          ref={nameRef}
          onBlur={handleDoneEdit}
          defaultValue={task.name}
          autoFocus
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setEdit(false); // Close without saving
            }
            if (e.key === "Enter") {
              handleDoneEdit(); // Save and close
            }
          }}
        />
      ) : (
        <p data-testid={`task-title-${task.id}`}>{task.name}</p>
      )}

      <div className="task-buttons">
        {task.status === "todo" && (
          <button data-testid={`move-right-${task.id}`} className="shiftBtn" onClick={handleShiftRight}>
            →
          </button>
        )}

        {task.status === "in-progress" && (
          <>
            <button data-testid={`move-left-${task.id}`} className="shiftBtn" onClick={handleShiftLeft}>
              ←
            </button>
            <button data-testid={`move-right-${task.id}`} className="shiftBtn" onClick={handleShiftRight}>
              →
            </button>
          </>
        )}

        {task.status === "completed" && (
          <button className="shiftBtn" onClick={handleShiftLeft}>
            ←
          </button>
        )}

        <button data-testid={`edit-button-${task.id}`} className="editBtn" onClick={handleEdit}>
          Edit
        </button>
        <button data-testid={`delete-button-${task.id}`} className="deleteBtn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};
