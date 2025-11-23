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

  return (
    <div className="dropdown_wrapper" ref={dropdownRef}>
      <div className="user_action_container">
        <input
          value={userInput}
          onChange={handleFilterChange}
          className="input"
        />
      </div>

      {open && (
        <>
          {userInput.length === 0 ? null : filteredData.length > 0 ? (
            <div className="data_item">
              {filteredData.map((country) => (
                <div key={country.name.common} className="country">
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
