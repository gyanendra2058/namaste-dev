import React, { useState } from "react";
import "./styles.css";
const selectedTab = {
  padding: "10px 20px",
  borderBottom: "2px solid blue",
  marginRight: "10px",
};
const notSelectedTab = {
  padding: "10px 20px",
  marginRight: "10px",
  borderBottom: "none",
};
function Tabs({ tabs }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const handleTabClick = (id) => {
    setSelectedIndex(id);
  };
  return (
    <div>
      {tabs.length > 0 ? (
        <>
          <div style={{ display: "flex", cursor: "pointer" }}>
            {tabs.map((tab, idx) => {
              return <Tab key={idx} id={idx} tab={tab} clickCb={handleTabClick} selected={selectedIndex === idx} />;
            })}
          </div>
          {tabs[selectedIndex].content ? (
            <div style={{ marginTop: "10px" }}>{tabs[selectedIndex].content}</div>
          ) : (
            <div>No content available</div>
          )}
        </>
      ) : (
        <div>No tabs available</div>
      )}
    </div>
  );
}

function Tab({ tab, id, clickCb, selected }) {
  const handleClick = () => {
    clickCb(id);
  };

  return tab.title ? (
    <div style={selected ? selectedTab : notSelectedTab} onClick={handleClick}>
      {tab.title}
    </div>
  ) : (
    <div>Tab {id + 1}</div>
  );
}
export default Tabs;
