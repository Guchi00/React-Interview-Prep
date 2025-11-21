import { useState } from "react";
import "./TabsBoard.css";
import { AutoComplete } from "./Tabs/AutoComplete/AutoComplete";

const initialTabsState = [
  "Auto-Completed",
  "Infinite-Scroll",
  "Star-Rating",
  "Multi-Select",
  "Data-Table",
  "Form-Validation",
  "Undo/Redo",
  "Accordion",
  "Carousel",
  "Tag-Input",
];

export const TabsBoard = () => {
  const [tabs, setTabs] = useState<string[]>(initialTabsState);
  const [activeTab, setActiveTab] = useState(initialTabsState[0]);

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="parent_container">
      <h1 className="title">React Interview Features</h1>

      <div className="tabs">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => handleActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tabs_content_container ">
        <AutoComplete />
      </div>
    </div>
  );
};
