import React from "react";

function FilterGroup({ minRating, handleFilter, rating }) {
  return (
    <ul className="align_center movie_filter">
      {rating.map((rat) => (
        <li
          key={rat}
          className={
            minRating === rat ? `movie_filter_item active` : `movie_filter_item`
          }
          onClick={() => handleFilter(rat)}
        >
          {rat}+ Star
        </li>
      ))}
    </ul>
  );
}

export default FilterGroup;
