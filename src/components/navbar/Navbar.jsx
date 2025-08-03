import {
  menu_icon,
  logo_icon,
  search_icon,
  upload_icon,
  more_icon,
  notification_icon,
  profile_icon,
} from "../../assets";
import "./navbar.css";
import { Link } from "react-router-dom";

const Navbar = ({ setSidebar }) => {
  return (
    <nav className="flex-div">
      <div className="nav-left flex-div">
        <img
          className="menu-icon"
          onClick={() => setSidebar((prev) => !prev)}
          src={menu_icon}
          alt="menu image"
        />
        <Link to="/">
          <img className="logo" src={logo_icon} alt="logo image" />
        </Link>
      </div>
      <div className="nav-middle flex-div">
        <div className="search-box flex-div">
          <input placeholder="Search..." type="text" />
          <img style={{ width: "15px" }} src={search_icon} alt="" />
        </div>
      </div>
      <div className="nav-right flex-div">
        <img src={upload_icon} alt="" />
        <img src={more_icon} alt="" />
        <img src={notification_icon} alt="" />
        <img
          style={{ width: "35px", borderRadius: "50%" }}
          src={profile_icon}
          alt=""
        />
      </div>
    </nav>
  );
};

export default Navbar;
