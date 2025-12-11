import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css'; // Ensure path is correct based on structure

const Index = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="landing-page">
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
                <div className="container">
                    <Link className="navbar-brand" to="/">ExchangePro</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/rates">Live Rates</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About Us</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <Link to="/login" className="btn btn-primary-custom ms-lg-3">Login</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero-section d-flex align-items-center">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 hero-content">
                            <h1>Fast & Secure Currency Exchange</h1>
                            <p>Get the best rates for your international transfers and travel money. Reliable, transparent, and quick.</p>
                            <Link to="/rates" className="btn btn-primary-custom btn-lg">Check Rates</Link>
                        </div>
                        <div className="col-lg-6 d-none d-lg-block">
                            {/* Placeholder for an image or illustration */}
                            <img src="https://www.investopedia.com/thmb/iUd1k4-e6NpOOTOpTu_WOuGlnqc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/5FactorsThatInfluenceExchangeRates-f305d6b13db54aa291ca07f1602d141a.jpg" alt="Exchange" className="img-fluid rounded shadow-lg" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="row text-center mb-5">
                        <div className="col-12">
                            <h2 className="display-5 fw-bold text-dark">Why Choose Us?</h2>
                        </div>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
                            <div className="feature-card">
                                <div className="feature-icon">🚀</div>
                                <h3>Fast Transactions</h3>
                                <p>Instant transfers and quick cash pickups at our locations.</p>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                            <div className="feature-card">
                                <div className="feature-icon">🔒</div>
                                <h3>Secure & Safe</h3>
                                <p>Bank-grade security protocols to keep your money safe.</p>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                            <div className="feature-card">
                                <div className="feature-icon">💰</div>
                                <h3>Best Rates</h3>
                                <p>Competitive exchange rates with low fees guaranteed.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer / More Content */}
            <footer className="footer-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <h5 className="footer-heading">ExchangePro</h5>
                            <p className="text-light">Your trusted partner for currency exchange and money transfers since 2010.</p>
                        </div>
                        <div className="col-md-2 mb-4">
                            <h5 className="footer-heading">Quick Links</h5>
                            <Link to="/" className="footer-link">Home</Link>
                            <Link to="/rates" className="footer-link">Live Rates</Link>
                            <Link to="/about" className="footer-link">About Us</Link>
                        </div>
                        <div className="col-md-2 mb-4">
                            <h5 className="footer-heading">Support</h5>
                            <Link to="/contact" className="footer-link">Contact Center</Link>
                            <Link to="/faq" className="footer-link">FAQs</Link>
                            <Link to="/terms" className="footer-link">Terms of Service</Link>
                        </div>
                        <div className="col-md-4 mb-4">
                            <h5 className="footer-heading">Newsletter</h5>
                            <p className="text-light">Subscribe for the latest rate alerts.</p>
                            <div className="input-group mb-3">
                                <input type="text" className="form-control" placeholder="Email Address" aria-label="Email Address" />
                                <button className="btn btn-primary-custom" type="button">Subscribe</button>
                            </div>
                        </div>
                    </div>
                    <div className="copyright text-light">
                        <p>&copy; 2024 ExchangePro. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Index;
