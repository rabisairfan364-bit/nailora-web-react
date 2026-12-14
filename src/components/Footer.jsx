
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="nailora-footer">

            {/* NEWSLETTER SECTION */}
            <div className="footer-newsletter">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-lg-7">
                            <span className="footer-subtitle">
                                A LITTLE BEAUTY IN YOUR INBOX
                            </span>

                            <h2>
                                Stay Beautiful.
                                <span> Stay Inspired.</span>
                            </h2>

                            <p>
                                Discover the latest nail trends, exclusive
                                offers and a little inspiration for your
                                next beautiful look.
                            </p>
                        </div>

                        <div className="col-lg-5">
                            <Link to="/contact" className="footer-newsletter-btn">
                                Explore Nailora <span>↗</span>
                            </Link>
                        </div>

                    </div>
                </div>
            </div>

            {/* MAIN FOOTER */}
            <div className="container footer-main">
                <div className="row g-5">

                    {/* BRAND */}
                    <div className="col-lg-4 col-md-6">

                        <Link to="/" className="footer-brand">
                            <span className="footer-logo">N</span>

                            <span>
                                <strong>NAILORA</strong>
                                <small>LUXURY NAIL ART STUDIO</small>
                            </span>
                        </Link>

                        <p className="footer-about">
                            Where beauty meets artistry. Experience
                            exceptional nail care, elegant designs and
                            a touch of luxury in every detail.
                        </p>

                        {/* SOCIAL LINKS - ADD YOUR REAL PROFILE URLS LATER */}
                        <div className="footer-socials">
                            <span aria-label="Facebook">f</span>
                            <span aria-label="Instagram">ig</span>
                            <span aria-label="Pinterest">p</span>
                            <span aria-label="TikTok">♪</span>
                        </div>

                    </div>

                    {/* QUICK LINKS */}
                    <div className="col-lg-2 col-md-6">

                        <h5 className="footer-heading">Explore</h5>

                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">Our Story</Link></li>
                            <li><Link to="/services">Our Services</Link></li>
                            <li><Link to="/gallery">Nail Gallery</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>

                    </div>

                    {/* SERVICES */}
                    <div className="col-lg-3 col-md-6">

                        <h5 className="footer-heading">Our Services</h5>

                        <ul className="footer-links">
                            <li><Link to="/services">Classic Manicure</Link></li>
                            <li><Link to="/services">Luxury Pedicure</Link></li>
                            <li><Link to="/services">Gel Nail Art</Link></li>
                            <li><Link to="/services">Nail Extensions</Link></li>
                            <li><Link to="/services">Custom Nail Designs</Link></li>
                        </ul>

                    </div>

                    {/* CONTACT */}
                    <div className="col-lg-3 col-md-6">

                        <h5 className="footer-heading">Get In Touch</h5>

                        <div className="footer-contact">
                            <span className="contact-symbol">✦</span>
                            <p>
                                <strong>Visit Our Studio</strong>
                                <small>Discover your beauty destination</small>
                            </p>
                        </div>

                        <div className="footer-contact">
                            <span className="contact-symbol">✉</span>
                            <p>
                                <strong>Appointments</strong>
                                <small>Connect with us through our contact page</small>
                            </p>
                        </div>

                        <Link to="/contact" className="footer-contact-btn">
                            Book Your Visit <span>↗</span>
                        </Link>

                    </div>

                </div>
            </div>

            {/* BOTTOM FOOTER */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-md-6">
                            <p>
                                © 2026 <strong>NAILORA</strong>.
                                All Rights Reserved.
                            </p>
                        </div>

                        <div className="col-md-6 text-md-end">
                            <span>
                                BEAUTY IS AN ART. MAKE IT YOURS.
                            </span>
                        </div>

                    </div>
                </div>
            </div>

        </footer>
    );
}

export default Footer;
