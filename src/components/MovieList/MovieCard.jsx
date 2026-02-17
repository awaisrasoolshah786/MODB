import React from "react";
import NoImage from "../../assets/img/Movie_PosterImg.jpg";
import StarImg from "../../assets/img/Star.png";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <a
      href={`https://www.themoviedb.org/movie/${movie.id}`}
      target="blank"
      className="movie_card"
    >
      <img
        src={movie.poster_path ?
          `https://image.tmdb.org/t/p/w500/${movie.poster_path}`:  NoImage}
        alt=""
        className="movie_poster"
      />
      <div className="movie_details">
        <h3 className="movie_details_heading">{movie.original_title}</h3>
        <div className="align_center movie_date_rate">
          <p>{movie.release_date}</p>
          <p>
            {movie.vote_average}
            <img src={StarImg} alt="rating icon" className="card_emoji" />
          </p>
        </div>
        <p className="movie_description">
          {movie.overview.slice(0, 100) + "..."}
        </p>
      </div>
    </a>
  );
};

export default MovieCard;
