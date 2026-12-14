
import { Link } from "react-router-dom";

const fallbackImage =
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85";

function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
}

function About() {
    return (
        <div className="about-page">

            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span>DISCOVER NAILORA</span>

                    <h1>
                        Beauty Begins <br />
                        At Your Fingertips
                    </h1>

                    <p>
                        Where elegance meets creativity, and every detail
                        tells a story.
                    </p>
                </div>
            </section>

            {/* ABOUT INTRODUCTION */}
            <section className="about-intro">

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85"
                        alt="Luxury nail art"
                        loading="lazy"
                        onError={handleImageError}
                    />
                </div>

                <div className="about-content">
                    <span className="about-label">
                        OUR STORY
                    </span>

                    <h2>
                        A Little Touch Of <span>Luxury</span>
                    </h2>

                    <p>
                        Welcome to NAILORA, your destination for beautiful,
                        creative and elegant nail art. We believe that nails
                        are more than just beauty; they are a reflection of
                        your personality and individual style.
                    </p>

                    <p>
                        Our passion is to create stunning nail designs with
                        attention to detail, creativity and a luxurious
                        experience for every client.
                    </p>

                    <Link to="/services" className="about-btn">
                        Explore Services
                    </Link>
                </div>

            </section>

            {/* MISSION AND VISION */}
            <section className="about-mission">

                <div>
                    <span>WHAT WE BELIEVE</span>

                    <h2>Our Mission</h2>

                    <p>
                        To make every client feel confident and beautiful
                        through creative nail art, quality service and
                        exceptional attention to detail.
                    </p>
                </div>

                <div>
                    <span>OUR VISION</span>

                    <h2>Our Vision</h2>

                    <p>
                        To become a trusted destination for modern nail
                        artistry, bringing elegance and creativity to
                        every fingertip.
                    </p>
                </div>

            </section>

            {/* WHY CHOOSE NAILORA */}
            <section className="about-why">

                <span className="about-label">
                    THE NAILORA EXPERIENCE
                </span>

                <h2>
                    Why Choose <span>Us?</span>
                </h2>

                <div className="about-features">

                    <div className="about-feature">
                        <div>✧</div>

                        <h3>Creative Designs</h3>

                        <p>
                            Unique nail designs inspired by your personal style.
                        </p>
                    </div>

                    <div className="about-feature">
                        <div>◇</div>

                        <h3>Attention To Detail</h3>

                        <p>
                            Every design is created with care and precision.
                        </p>
                    </div>

                    <div className="about-feature">
                        <div>♡</div>

                        <h3>Premium Experience</h3>

                        <p>
                            A relaxing and elegant experience every time.
                        </p>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default About;
