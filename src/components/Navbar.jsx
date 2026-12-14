
import { NavLink, Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg nailora-navbar">
            <div className="container nailora-container">

                {/* BRAND LOGO */}
                <Link className="navbar-brand nailora-brand" to="/">
                    <span className="nailora-logo">N</span>

                    <span className="brand-details">
                        <strong>NAILORA</strong>
                        <small>LUXURY NAIL ART STUDIO</small>
                    </span>
                </Link>

                {/* MOBILE TOGGLER */}
                <button
                    className="navbar-toggler nailora-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#nailoraNavbar"
                    aria-controls="nailoraNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* NAVIGATION LINKS */}
                <div className="collapse navbar-collapse" id="nailoraNavbar">

                    <ul className="navbar-nav mx-auto nailora-links">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">
                                About
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/services">
                                Services
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/gallery">
                                Gallery
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">
                                Contact
                            </NavLink>
                        </li>

                    </ul>

                    <Link to="/contact" className="nailora-book-btn">
                        Book Appointment
                        <span>↗</span>
                    </Link>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
