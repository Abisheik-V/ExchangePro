import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Navbar - Consistent with Index.jsx */}
            <nav className="navbar navbar-expand-lg navbar-dark fixed-top no-print" style={{ backgroundColor: '#004d40' }}>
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
                                <Link className="nav-link active" to="/about">About Us</Link>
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
            <section className="about-hero text-white text-center py-5" style={{ backgroundColor: '#004d40', marginTop: '76px' }}>
                <div className="container py-5">
                    <h1 className="display-4 fw-bold">About ExchangePro</h1>
                    <p className="lead">Building trust through transparent currency exchange since 2010.</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-5">
                <div className="container">
                    <div className="row align-items-center mb-5">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <img src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Our Team" className="img-fluid rounded shadow-lg" />
                        </div>
                        <div className="col-lg-6">
                            <h2 className="mb-4 text-dark font-weight-bold">Our Story</h2>
                            <p className="text-muted mb-3">
                                Founded in 2010, ExchangePro began with a simple mission: to make currency exchange accessible, fair, and transparent for everyone. We saw a market filled with hidden fees and confusing rates, and we knew there had to be a better way.
                            </p>
                            <p className="text-muted">
                                Over the last decade, we have grown from a single storefront to a trusted global partner, serving thousands of customers daily. Our commitment to honest pricing and exceptional customer service has never wavered.
                            </p>
                        </div>
                    </div>

                    <div className="row mb-5">
                        <div className="col-md-6 mb-4">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-body p-4 text-center">
                                    <div className="mb-3 text-primary">
                                        <i className="bi bi-bullseye display-4"></i>
                                    </div>
                                    <h3 className="card-title h4">Our Mission</h3>
                                    <p className="card-text text-muted">
                                        To empower individuals and businesses by providing the most competitive exchange rates and seamless financial solutions, ensuring every transaction is secure and value-driven.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-4">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-body p-4 text-center">
                                    <div className="mb-3 text-primary">
                                        <i className="bi bi-eye display-4"></i>
                                    </div>
                                    <h3 className="card-title h4">Our Vision</h3>
                                    <p className="card-text text-muted">
                                        To be the world’s leading and most trusted currency exchange platform, recognized for innovation, integrity, and customer-centricity in the financial services industry.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row text-center mt-5">
                        <div className="col-12 mb-5">
                            <h2 className="fw-bold">Why Choose Us?</h2>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="mb-3">
                                <i className="bi bi-shield-check display-4 text-success"></i>
                            </div>
                            <h5>Secure Transactions</h5>
                            <p className="text-muted small">Bank-grade security protocols to keep your money safe.</p>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="mb-3">
                                <i className="bi bi-graph-down-arrow display-4 text-danger"></i>
                            </div>
                            <h5>Low Fees</h5>
                            <p className="text-muted small">Transparent pricing with no hidden charges or surprises.</p>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="mb-3">
                                <i className="bi bi-clock-history display-4 text-warning"></i>
                            </div>
                            <h5>Fast Processing</h5>
                            <p className="text-muted small">Instant transfers and quick cash pickups available 24/7.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer - Consistent with Index.jsx */}
            <footer className="footer-section no-print">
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

export default About;
