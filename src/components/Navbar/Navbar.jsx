import PopularImg from "../../assets/img/Popular.png";
import StarImg from "../../assets/img/Star.png";
import PartyImg from "../../assets/img/Party.png";
import "./Navbar.css";

const Navbar = ({ setNavBarData }) => {
  const headerList = [
    {
      link: "discover/movie",
      name: "Popular",
      img: PopularImg,
    },
    {
      link: "tv/top_rated",
      name: "Top Rated",
      img: StarImg,
    },
    {
      link: "movie/upcoming",
      name: "Upcoming",
      img: PartyImg,
    },
  ];

  return (
    <nav className="navbar">
      <h1>Movie App</h1>

      <div className="navbar_links">
        {headerList.map((item, index) => (
          <button
            key={index}
            onClick={() => setNavBarData(item)}
          >
            {item.name}
            <img src={item.img} className="navbar_emoji" />
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
