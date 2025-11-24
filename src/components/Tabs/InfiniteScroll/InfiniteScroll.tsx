import React from "react";
import type { Country } from "../../TabsBoard";
import "./InfiniteScroll.css";

interface InfiniteScrollingProps {
  countries: Country[];
}

export const InfiniteScroll = ({ countries }: InfiniteScrollingProps) => {
  return (
    <div className="infinitescroll_container">
      <div className="countries_container">
        {countries.slice(0, 20).map((country, index) => (
          <div className="country" key={index}>
            <p>{country.name.common}</p>
            <p>{country.capital}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
