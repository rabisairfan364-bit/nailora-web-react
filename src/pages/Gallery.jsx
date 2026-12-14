
import { Link } from "react-router-dom";

const fallbackImage =
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85";

function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
}

function Gallery() {

    const galleryItems = [
        {
            image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
            title: "Elegant Nude",
            category: "CLASSIC COLLECTION"
        },
        {
            image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
            title: "Luxury Beauty",
            category: "LUXURY COLLECTION"
        },
        {
            image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
            title: "Modern Glam",
            category: "GLAM COLLECTION"
        },
        {
            image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
            title: "French Elegance",
            category: "CLASSIC COLLECTION"
        },
        {
            image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
            title: "Creative Art",
            category: "ART COLLECTION"
        },
        {
            image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
            title: "Soft Glam",
            category: "LUXURY COLLECTION"
        }
    ];

    return (
        <div className="gallery-page">

            {/* HERO SECTION */}
            <section className="gallery-hero">
                <div className="gallery-hero-content">

                    <span>THE ART OF BEAUTY</span>

                    <h1>
                        Our Creative <i>Gallery</i>
                    </h1>

                    <p>
                        A collection of beautiful details, artistic touches
                        and timeless elegance.
                    </p>

                </div>
            </section>

            {/* INTRO SECTION */}
            <section className="gallery-intro">

                <span>OUR PORTFOLIO</span>

                <h2>
                    Inspiration At <i>Every Fingertip</i>
                </h2>

                <p>
                    Explore our collection of nail art styles,
                    created with creativity, passion and elegance.
                </p>

            </section>

            {/* GALLERY CARDS */}
            <section className="gallery-grid">

                {galleryItems.map((item, index) => (

                    <div className="gallery-card" key={index}>

                        <div className="gallery-image">

                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                onError={handleImageError}
                            />

                            <div className="gallery-overlay">

                                <span>{item.category}</span>

                                <h3>{item.title}</h3>

                                <div className="gallery-decoration">
                                    ✧
                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </section>

            {/* BOTTOM BANNER */}
            <section className="gallery-bottom">

                <span>NAILORA — LUXURY NAIL ART STUDIO</span>

                <h2>
                    Beauty Is In The <i>Details.</i>
                </h2>

                <p>
                    Let your nails express your unique personality.
                </p>

                <Link to="/contact">
                    Contact Us
                </Link>

            </section>

        </div>
    );
}

export default Gallery;
