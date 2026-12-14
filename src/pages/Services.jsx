
import { Link } from "react-router-dom";

const fallbackImage =
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85";

function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
}

function Services() {

    const services = [
        {
            number: "01",
            name: "Classic Manicure",
            description: "A refreshing nail care experience with shaping, cuticle care and a beautiful finish.",
            image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
            price: "Starting at $20"
        },
        {
            number: "02",
            name: "Gel Nail Art",
            description: "Beautiful glossy nails with elegant designs and a long-lasting finish.",
            image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
            price: "Starting at $35"
        },
        {
            number: "03",
            name: "Acrylic Extensions",
            description: "Elegant extensions designed to give your nails a beautiful and refined look.",
            image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
            price: "Starting at $45"
        },
        {
            number: "04",
            name: "Luxury Nail Art",
            description: "Creative and personalized nail designs with beautiful details and artistic touches.",
            image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
            price: "Starting at $30"
        },
        {
            number: "05",
            name: "French Manicure",
            description: "A timeless and sophisticated nail style for a clean and graceful appearance.",
            image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
            price: "Starting at $25"
        },
        {
            number: "06",
            name: "Nail Care Treatment",
            description: "Give your nails the care and attention they deserve with our nourishing treatments.",
            image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
            price: "Starting at $18"
        }
    ];

    return (
        <div className="services-page">

            {/* HERO SECTION */}
            <section className="services-hero">
                <div>
                    <span>BEAUTY IN EVERY DETAIL</span>

                    <h1>
                        Our Luxury <i>Services</i>
                    </h1>

                    <p>
                        Discover the art of beautiful nails with NAILORA.
                    </p>
                </div>
            </section>

            {/* INTRO SECTION */}
            <section className="services-intro">

                <span>THE NAILORA COLLECTION</span>

                <h2>
                    Designed To Make You <i>Feel Beautiful</i>
                </h2>

                <p>
                    From timeless classics to creative nail art,
                    explore our collection of beauty services.
                </p>

            </section>

            {/* SERVICES CARDS */}
            <section className="services-grid">

                {services.map((service) => (

                    <div className="service-card" key={service.number}>

                        <div className="service-image">

                            <img
                                src={service.image}
                                alt={service.name}
                                loading="lazy"
                                onError={handleImageError}
                            />

                            <span className="service-number">
                                {service.number}
                            </span>

                        </div>

                        <div className="service-info">

                            <h3>{service.name}</h3>

                            <p>{service.description}</p>

                            <div className="service-bottom">

                                <span>{service.price}</span>

                                <Link to="/contact">
                                    Enquire Now ↗
                                </Link>

                            </div>

                        </div>

                    </div>

                ))}

            </section>

            {/* FINAL BANNER */}
            <section className="services-quote">

                <span>YOUR BEAUTY, OUR PASSION</span>

                <h2>
                    Every Detail Deserves A <i>Little Luxury.</i>
                </h2>

                <Link to="/contact">
                    Get In Touch
                </Link>

            </section>

        </div>
    );
}

export default Services;
