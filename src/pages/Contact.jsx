
import { useState } from "react";

function Contact() {

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        setSubmitted(true);
        e.target.reset();
    };

    return (
        <div className="contact-page">

            {/* HERO SECTION */}
            <section className="contact-hero">
                <div>
                    <span>WE WOULD LOVE TO HEAR FROM YOU</span>

                    <h1>
                        Let's Get In <i>Touch</i>
                    </h1>

                    <p>
                        Your journey to beautiful nails starts here.
                    </p>
                </div>
            </section>

            {/* CONTACT INTRO */}
            <section className="contact-intro">

                <span>CONTACT NAILORA</span>

                <h2>
                    We Are Here For <i>You</i>
                </h2>

                <p>
                    Have a question or want to know more about our services?
                    Send us a message and we will be happy to assist you.
                </p>

            </section>

            {/* CONTACT MAIN */}
            <section className="contact-main">

                {/* CONTACT DETAILS */}
                <div className="contact-details">

                    <span className="contact-label">
                        GET IN TOUCH
                    </span>

                    <h2>
                        Let's Talk About <i>Beauty</i>
                    </h2>

                    <p className="contact-description">
                        We would love to help you find the perfect
                        nail style for your next beautiful look.
                    </p>

                    <div className="contact-detail-item">
                        <div className="contact-icon">✉</div>

                        <div>
                            <h3>Email Us</h3>
                            <p>hello@nailora.com</p>
                        </div>
                    </div>

                    <div className="contact-detail-item">
                        <div className="contact-icon">☎</div>

                        <div>
                            <h3>Call Us</h3>
                            <p>+92 300 0000000</p>
                        </div>
                    </div>

                    <div className="contact-detail-item">
                        <div className="contact-icon">⌖</div>

                        <div>
                            <h3>Visit Our Studio</h3>
                            <p>Karachi, Pakistan</p>
                        </div>
                    </div>

                    {/* OPENING HOURS */}
                    <div className="contact-hours">

                        <h3>Opening Hours</h3>

                        <p>
                            Monday – Saturday
                            <span>10 AM – 8 PM</span>
                        </p>

                        <p>
                            Sunday
                            <span>By Appointment</span>
                        </p>

                    </div>

                </div>

                {/* CONTACT FORM */}
                <div className="contact-form-container">

                    <div className="contact-form-heading">

                        <span>SEND US A MESSAGE</span>

                        <h2>
                            We'd Love To <i>Hear From You</i>
                        </h2>

                    </div>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="contact-input-row">

                            <div className="contact-field">
                                <label htmlFor="contact-name">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    id="contact-name"
                                    name="name"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-email">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                        </div>

                        <div className="contact-field">

                            <label htmlFor="contact-subject">
                                Subject
                            </label>

                            <input
                                type="text"
                                id="contact-subject"
                                name="subject"
                                placeholder="What is your message about?"
                                required
                            />

                        </div>

                        <div className="contact-field">

                            <label htmlFor="contact-message">
                                Your Message
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                rows="5"
                                placeholder="Write your message here..."
                                required
                            ></textarea>

                        </div>

                        <button
                            type="submit"
                            className="contact-submit"
                        >
                            Send Message <span>↗</span>
                        </button>

                        {submitted && (
                            <p
                                className="contact-success"
                                role="status"
                            >
                                Thank you! Your demo form submission
                                was completed. No message has been
                                sent or saved.
                            </p>
                        )}

                    </form>

                </div>

            </section>

            {/* LOCATION SECTION */}
            <section className="contact-location">

                <span>FIND US</span>

                <h2>
                    Visit Our <i>Studio</i>
                </h2>

                <p>
                    We look forward to welcoming you to NAILORA.
                </p>

                <div className="contact-location-box">

                    <div className="contact-location-icon">
                        ⌖
                    </div>

                    <h3>NAILORA Beauty Studio</h3>

                    <p>Karachi, Pakistan</p>

                </div>

            </section>

        </div>
    );
}

export default Contact;
