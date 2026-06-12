import "./Header.css";
import { Link } from "react-router-dom";
const Header = () => {
    return (
        <header className="header">


            <nav className="nav">
                <div className="elementum"> BOBA TEA</div>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/menu">Menu</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li>Contact</li>
                    <li>FAQ's</li>
                </ul>
                <div className="menu-icon">≣</div>

            </nav>



        </header>

    );
};
export default Header;