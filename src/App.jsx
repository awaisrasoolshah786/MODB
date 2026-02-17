import { useState } from "react";
import "./App.css";
import MovieList from "./components/MovieList/MovieList";
import Navbar from "./components/Navbar/Navbar";

import PopularImg from "./assets/img/Popular.png";

const App = () => {
  const [navBarData, setNavBarData] = useState({
    link: "discover/movie",
    name: "Popular",
    img: PopularImg,
  });

  return (
    <div className="app">
      <Navbar setNavBarData={setNavBarData} />
      <MovieList navBarButton={navBarData} />
    </div>
  );
};

export default App;
