import { Link } from "react-router-dom";
import "../Css/Navbar.css";
import { getPopularMovies } from "../services/api";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" onClick={getPopularMovies()}>📽️ Sahil's MVR</Link>  {/* the <link> is html to add css files , etc but <Link> is react tag to redirect to clickable liks different from <a href=""/> as no reloading after clicking*/}
            </div>
            <div className="navbar-links">
                <Link className="nav-link" to="/">Home</Link>
                <Link className="nav-link" to="/favourite">Favourites</Link>
            </div>
        </nav>
    )
}
export default Navbar;