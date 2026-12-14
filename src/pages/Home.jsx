
import { Link } from "react-router-dom";

const fallbackImage =
    "https://images.unsplash.com/photo-1641814250010-9887d86eedfd?auto=format&fit=crop&w=1000&q=85";

function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
}

const services = [
    {
        id: 1,
        title: "Luxury Manicure",
        description:
            "Give your hands the care and elegance they deserve with our signature manicure.",
        image:
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
        number: "01"
    },
    {
        id: 2,
        title: "Elegant Nail Art",
        description:
            "Express your personality through beautiful, creative and customized nail designs.",
        image:
            "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
        number: "02"
    },
    {
        id: 3,
        title: "Premium Nail Extensions",
        description:
            "Discover flawless length, beautiful shapes and a sophisticated finish.",
        image:
            "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
        number: "03"
    }
];

function Home() {
    return (
        <main className="nailora-home">

            {/* HERO SECTION */}

            <section className="home-hero">

                <div className="home-hero-overlay"></div>

                <div className="container home-hero-container">

                    <div className="home-hero-content">

                        <span className="home-eyebrow">
                            <span></span>
                            THE ART OF BEAUTIFUL NAILS
                        </span>

                        <h1>
                            Beauty in Every
                            <span> Little Detail.</span>
                        </h1>

                        <p>
                            Discover the perfect blend of creativity,
                            elegance and luxury. Let your nails tell
                            a beautiful story with Nailora.
                        </p>

                        <div className="home-hero-actions">

                            <Link to="/services" className="home-primary-btn">
                                Explore Our Services
                                <span>↗</span>
                            </Link>

                            <Link to="/gallery" className="home-secondary-btn">
                                Discover Our Art
                            </Link>

                        </div>

                        <div className="home-hero-note">
                            <span>✦</span>
                            YOUR BEAUTY, OUR PASSION
                        </div>

                    </div>

                    <div className="home-hero-side-text">
                        <span>NAILORA</span>
                        <span>EST. WITH ELEGANCE</span>
                    </div>

                </div>

                <div className="home-hero-bottom">
                    <span>01 — BEAUTY</span>
                    <span>02 — ARTISTRY</span>
                    <span>03 — ELEGANCE</span>
                </div>

            </section>

            {/* INTRODUCTION */}

            <section className="home-intro">

                <div className="container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">

                            <div className="intro-image-wrapper">

                                <img
                                    src={fallbackImage}
                                    alt="Elegant Nailora manicure"
                                    loading="lazy"
                                    onError={handleImageError}
                                />

                                <div className="intro-image-label">
                                    <span>THE NAILORA EXPERIENCE</span>
                                    <strong>Beauty Meets Artistry</strong>
                                </div>

                            </div>

                        </div>

                        <div className="col-lg-6">

                            <div className="intro-content">

                                <span className="home-section-label">
                                    WELCOME TO NAILORA
                                </span>

                                <h2>
                                    More Than Nails.
                                    <span> It's An Experience.</span>
                                </h2>

                                <p>
                                    At Nailora, we believe that beautiful
                                    nails are a form of self-expression.
                                    Our studio combines creativity,
                                    attention to detail and a passion
                                    for beauty to create a truly special
                                    experience.
                                </p>

                                <p>
                                    From timeless elegance to modern nail
                                    art, every detail is designed to make
                                    you feel confident and beautiful.
                                </p>

                                <Link to="/about" className="home-text-link">
                                    Discover Our Story <span>↗</span>
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* SERVICES */}

            <section className="home-services">

                <div className="container">

                    <div className="home-section-heading">

                        <span className="home-section-label">
                            OUR SIGNATURE COLLECTION
                        </span>

                        <h2>
                            Beauty Begins <span>At Your Fingertips.</span>
                        </h2>

                        <p>
                            Explore our carefully crafted nail services
                            designed to celebrate your unique style.
                        </p>

                    </div>

                    <div className="row g-4">

                        {services.map((service) => (

                            <div className="col-lg-4 col-md-6" key={service.id}>

                                <article className="home-service-card">

                                    <div className="service-image">

                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            loading="lazy"
                                            onError={handleImageError}
                                        />

                                        <span className="service-number">
                                            {service.number}
                                        </span>

                                    </div>

                                    <div className="service-card-content">

                                        <span className="service-small-label">
                                            NAILORA SIGNATURE
                                        </span>

                                        <h3>{service.title}</h3>

                                        <p>{service.description}</p>

                                        <Link to="/services">
                                            Explore Service <span>↗</span>
                                        </Link>

                                    </div>

                                </article>

                            </div>

                        ))}

                    </div>

                    <div className="services-bottom-link">
                        <Link to="/services">
                            VIEW ALL SERVICES <span>↗</span>
                        </Link>
                    </div>

                </div>

            </section>

            {/* WHY CHOOSE US */}

            <section className="home-why">

                <div className="container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-5">

                            <span className="home-section-label">
                                THE NAILORA DIFFERENCE
                            </span>

                            <h2>
                                A Touch of
                                <span> Luxury.</span>
                                A World of Beauty.
                            </h2>

                            <p>
                                Every visit is designed around your
                                comfort, creativity and personal style.
                                Experience beauty with attention to
                                every little detail.
                            </p>

                            <Link to="/about" className="home-primary-btn">
                                Why Nailora <span>↗</span>
                            </Link>

                        </div>

                        <div className="col-lg-7">

                            <div className="why-features">

                                <div className="why-feature">
                                    <span>01</span>
                                    <div>
                                        <h4>Personalized Designs</h4>
                                        <p>
                                            Beautiful nail designs inspired
                                            by your unique personality.
                                        </p>
                                    </div>
                                    <strong>✦</strong>
                                </div>

                                <div className="why-feature">
                                    <span>02</span>
                                    <div>
                                        <h4>Attention to Detail</h4>
                                        <p>
                                            Carefully crafted nail experiences
                                            with an elegant finish.
                                        </p>
                                    </div>
                                    <strong>✦</strong>
                                </div>

                                <div className="why-feature">
                                    <span>03</span>
                                    <div>
                                        <h4>Relaxing Experience</h4>
                                        <p>
                                            A welcoming atmosphere created
                                            for your comfort.
                                        </p>
                                    </div>
                                    <strong>✦</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* GALLERY PREVIEW */}

            <section className="home-gallery">

                <div className="container">

                    <div className="home-section-heading">

                        <span className="home-section-label">
                            A LITTLE INSPIRATION
                        </span>

                        <h2>
                            Art That Speaks <span>Elegance.</span>
                        </h2>

                        <p>
                            Explore beautiful nail inspiration and
                            discover your next signature look.
                        </p>

                    </div>

                    <div className="home-gallery-grid">

                        <div className="gallery-item gallery-large">
                            <img
                                src="https://assets.acira.dev/01KMV2W3DG8Z8DG65960B004KB/01KMV3DM0658Y7QHB91B24SMCZ.jpg"
                                alt="Gold and pink floral nail art"
                                loading="lazy"
                                onError={handleImageError}
                            />
                            <span>01 — MODERN ELEGANCE</span>
                        </div>

                        <div className="gallery-item">
                            <img
                                src="https://vslstadiumcommons.com/assets/image/home/slide-banner-1.png"
                                alt="Black and gold luxury manicure"
                                loading="lazy"
                                onError={handleImageError}
                            />
                            <span>02 — TIMELESS BEAUTY</span>
                        </div>

                        <div className="gallery-item">
                            <img
                                src="https://labellenailsanjose.com/wp-content/uploads/2025/06/1391.jpg.webp"
                                alt="Elegant gold glitter nail art"
                                loading="lazy"
                                onError={handleImageError}
                            />
                            <span>03 — CREATIVE ART</span>
                        </div>

                    </div>

                    <div className="services-bottom-link">
                        <Link to="/gallery">
                            EXPLORE FULL GALLERY <span>↗</span>
                        </Link>
                    </div>

                </div>

            </section>

            {/* FINAL BANNER */}

            <section className="home-final-banner">

                <div className="container">

                    <span>YOUR MOMENT OF BEAUTY</span>

                    <h2>
                        Let Your Nails
                        <span> Make A Statement.</span>
                    </h2>

                    <p>
                        Your next beautiful look is just an appointment away.
                    </p>

                    <Link to="/contact" className="home-primary-btn">
                        Book Your Appointment <span>↗</span>
                    </Link>

                </div>

            </section>

        </main>
    );
}

export default Home;
