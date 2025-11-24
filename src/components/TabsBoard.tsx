import React, { useEffect, useState, useRef, type ChangeEvent } from "react";
import "./TabsBoard.css";
import { AutoComplete } from "./Tabs/AutoComplete/AutoComplete";
import { InfiniteScroll } from "./Tabs/InfiniteScroll/InfiniteScroll";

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

export interface Country {
  name: { common: string };
  capital?: string[];
}

export const TabsBoard = () => {
  const [tabs, setTabs] = useState<string[]>(initialTabsState);
  const [activeTab, setActiveTab] = useState(initialTabsState[0]);
  const [countries, setCountries] = useState<Country[]>([]);

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    const handleGetCountries = async () => {
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/all?fields=name`
        );
        if (!response.ok) {
          console.log("an error occured while fetching data");
        }
        const data = await response.json();
        const sortedData = data.sort((a: Country, b: Country) =>
          a.name.common.localeCompare(b.name.common)
        );
        setCountries(sortedData);
      } catch (error) {
        console.log(error);
      }
    };
    handleGetCountries();
  }, []);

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
        {/* I am {activeTab} */}
        {activeTab === "Auto-Completed" && (
          <AutoComplete countries={countries} />
        )}
        {activeTab === "Infinite-Scroll" && (
          <InfiniteScroll countries={countries} />
        )}
      </div>
    </div>
  );
};
