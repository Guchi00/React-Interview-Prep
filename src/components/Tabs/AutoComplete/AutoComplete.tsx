import React, { useEffect, useState, useRef, type ChangeEvent } from "react";
import "./AutoComplete.css";

interface Country {
  name: { common: string };
}
export const AutoComplete = () => {
  const [userInput, setUserInput] = useState("");
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredData, setFilteredData] = useState<Country[]>([]);
  const [open, setOpen] = useState(false);
  const [highligthedIndex, setHighlightedIndex] = useState<number>(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    const userInput = event.target.value;
    setUserInput(userInput);
    setOpen(true);
    if (userInput === "") {
      setFilteredData([]);
    }
    const newData = countries.filter((country) =>
      country.name.common
        .toLocaleLowerCase()
        .includes(userInput.toLocaleLowerCase())
    );
    setFilteredData(newData);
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

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      setUserInput("");
    };
  }, [open]);

  const handleKeydown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (userInput.length === 0 || filteredData.length < 0) return;

    switch (event.key) {
      case "ArrowDown":
        setHighlightedIndex((prev) =>
          prev < filteredData.length - 1 ? prev + 1 : 0
        );
        break;

      case "ArrowUp":
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredData.length - 1
        );
        break;

      case "Enter":
        if (highligthedIndex >= 0) {
          setUserInput(filteredData[highligthedIndex].name.common);
          setOpen(false);
        }
        break;

      case "Escape":
        setOpen(false);
        break;

      default:
        break;
    }
  };
  return (
    <div className="dropdown_wrapper" ref={dropdownRef}>
      <div className="user_action_container">
        <input
          value={userInput}
          onChange={handleFilterChange}
          onKeyDown={handleKeydown}
          className="input"
        />
      </div>

      {open && (
        <>
          {userInput.length === 0 ? null : filteredData.length > 0 ? (
            <div className="data_item">
              {filteredData.map((country, index) => (
                <div
                  key={country.name.common}
                  className={`country ${
                    index === highligthedIndex ? "active" : ""
                  }`}
                >
                  <a>{country.name.common}</a>
                </div>
              ))}
            </div>
          ) : (
            <p className="no_result">No Result</p>
          )}
        </>
      )}
    </div>
  );
};
