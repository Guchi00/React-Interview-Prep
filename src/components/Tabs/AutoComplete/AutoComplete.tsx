import React, { useEffect, useState, type ChangeEvent } from "react";
import "./AutoComplete.css";

interface Country {
  name: { common: string };
}
export const AutoComplete = () => {
  const [userInput, setUserInput] = useState("");
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredData, setFilteredData] = useState<Country[]>([]);

  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    const userInput = event.target.value;
    setUserInput(userInput);
    if (userInput === "") return;
    setFilteredData([]);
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

  return (
    <div>
      <div className="user_action_container">
        <input
          value={userInput}
          onChange={handleFilterChange}
          className="input"
        />
      </div>
      {filteredData && (
        <div className="data_item">
          {filteredData.map((country) => (
            <div key={country.name.common} className="country">
              <a>{country.name.common}</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
