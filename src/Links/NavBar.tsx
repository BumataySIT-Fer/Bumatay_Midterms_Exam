import { Link } from "react-router-dom";
import "./Navbar.css"
function NavBar(){

return(
    <nav>

    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/services">Services</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/bookrequest">BookRequest</Link>
    <Link to="/eventfeedback">EventFeedback</Link>


    </nav>
)



}

export default NavBar;