import React, { useEffect, useState } from "react";
import axios from "axios";
import _ from "lodash";

import "./MovieList.css";
import MovieCard from "./MovieCard";
import FilterGroup from "./FilterGroup";
import { modbApiKey } from "../../helpers/constants";

const MovieList = ({ navBarButton }) => {
  const { link, name, img } = navBarButton;

  const [moviesData, setMoviesData] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [filterMovies, setFilterMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [loading, setLoading] = useState(false);

  const [sort, setSort] = useState({
    by: "default",
    order: "asc",
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const url = `https://api.themoviedb.org/3/${link}`;
        setLoading(true);

        const res = await axios.get(url, {
          params: {
            api_key: modbApiKey,
            include_adult: false,
            include_video: false,
            language: "en-US",
            page: pageNo,
          },
        });

        setMoviesData(res.data.results);
        setFilterMovies(res.data.results);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [pageNo, link]);

  const handleChangePageNo = (type) => {
    if (type === "Next") {
      setPageNo((prev) => (prev < 38 ? prev + 1 : 1));
    } else {
      setPageNo((prev) => (prev > 1 ? prev - 1 : 38));
    }
  };

  useEffect(() => {
    if (sort.by === "default") {
      setFilterMovies(moviesData);
      return;
    }

    const sortedMovies = _.orderBy([...filterMovies], [sort.by], [sort.order]);

    setFilterMovies(sortedMovies);
  }, [sort.by, sort.order]);

  const handleFilter = (rate) => {
    if (rate === minRating) {
      setMinRating(0);
      setFilterMovies(moviesData);
    } else {
      setMinRating(rate);

      const filtered = moviesData.filter((movie) => movie.vote_average >= rate);

      setFilterMovies(filtered);
    }
  };

  const handleSort = (e) => {
    const { name, value } = e.target;

    setSort((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="movie_list">
      <div className="pagination-container">
        {["Prev", "Next"].map((value) => (
          <button
            className="pagination-btn"
            key={value}
            onClick={() => handleChangePageNo(value)}
          >
            {value}
          </button>
        ))}
      </div>

      <header className="align_center movie_list_header">
        <h2 className="align_center movie_list_heading">
          {name}
          <img src={img} alt="" className="navbar_emoji" />
        </h2>

        <div className="align_center movie_list_fs">
          <FilterGroup
            minRating={minRating}
            handleFilter={handleFilter}
            rating={[8, 7, 6]}
          />

          <select
            name="by"
            onChange={handleSort}
            value={sort.by}
            className="movie_sorting"
          >
            <option value="default">SortBy</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>

          <select
            name="order"
            onChange={handleSort}
            value={sort.order}
            className="movie_sorting"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </header>
      {loading && <div className="loading">Loading...</div>}
      <div className="movie_cards">
        {filterMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
