import React, { useState, useCallback, useRef } from "react";
import "./styles.css";

const SortableList = () => {
  const [itemList, setItemList] = useState([]);
  const itemInputRef = useRef(null);
  const handleAddItem = () => {
    const text = itemInputRef.current.value;
    setItemList((prev) => [...prev, { text, id: crypto.randomUUID() }]);
    itemInputRef.current.value = "";
  };

  const handleSortAsc = () => {
    const sortedItems = [...itemList].sort((a, b) => a.text.localeCompare(b.text));
    setItemList(sortedItems);
  };

  const handleSortDesc = () => {
    const sortedItems = [...itemList].sort((a, b) => b.text.localeCompare(a.text));
    setItemList(sortedItems);
  };

  return (
    <div className="sortable-list-container">
      <h3>Sortable List</h3>
      <input ref={itemInputRef} type="text" placeholder="Add a new item" />
      <button onClick={handleAddItem}>Add Item</button>

      <div>
        <button onClick={handleSortAsc}>Sort Ascending</button>
        <button onClick={handleSortDesc}>Sort Descending</button>
      </div>
      <div className="list-items">
        {itemList.map((item, idx) => {
          return (
            <li key={item.id} id={`item-${idx}`}>
              {item.text}
            </li>
          );
        })}
      </div>
    </div>
  );
};

export default SortableList;
