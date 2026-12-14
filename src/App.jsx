
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Components CSS
import './components/Navbar.css';
import './components/Footer.css';

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

// Pages CSS
import './pages/Home.css';
import './pages/About.css';
import './pages/Services.css';
import './pages/Gallery.css';
import './pages/Contact.css';

// Global CSS
import './App.css';

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>

            <Footer />

        </BrowserRouter>
    );
}

export default App;
