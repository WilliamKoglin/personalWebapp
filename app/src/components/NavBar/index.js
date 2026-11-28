import { useNavigate } from "react-router-dom";
import "./NavBar.css";

const Navbar = () => {
  
  const navigate = useNavigate();

  const homenav = () => {
    navigate("/");
  };
  const willnav = () => {
    navigate("/will");
  };
  return (
    <div className='navBar'>
      <div className="header-buttons">
        <button type="button" className="header-button" onClick={homenav}>Home</button>
        <button type="button" className="header-button" onClick={willnav}>Chat with William</button>
      </div>
    </div>
  );
};


export default Navbar;
