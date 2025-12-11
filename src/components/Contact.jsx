import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const Contact = () => {
    return (
        <div className="contact-page">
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
                                <Link className="nav-link" to="/about">About Us</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <Link to="/login" className="btn btn-primary-custom ms-lg-3">Login</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="contact-hero text-white text-center py-5" style={{ backgroundColor: '#004d40', marginTop: '76px' }}>
                <div className="container py-5">
                    <h1 className="display-4 fw-bold">Contact Us</h1>
                    <p className="lead">We're here to help! Reach out to us for any queries or support.</p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-5">
                        {/* Contact Info */}
                        <div className="col-lg-5">
                            <div className="p-4 bg-light rounded shadow-sm h-100">
                                <h3 className="mb-4 text-dark fw-bold">Get in Touch</h3>
                                <div className="d-flex mb-4">
                                    <div className="flex-shrink-0">
                                        <i className="bi bi-geo-alt-fill fs-4 text-primary"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h5 className="mb-1">Head Office</h5>
                                        <p className="text-muted mb-0">123 Exchange Blvd, Financial District,<br />New York, NY 10005, USA</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-4">
                                    <div className="flex-shrink-0">
                                        <i className="bi bi-telephone-fill fs-4 text-primary"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h5 className="mb-1">Phone</h5>
                                        <p className="text-muted mb-0">+1 (555) 123-4567</p>
                                        <p className="text-muted mb-0">+1 (555) 987-6543</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-4">
                                    <div className="flex-shrink-0">
                                        <i className="bi bi-envelope-fill fs-4 text-primary"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h5 className="mb-1">Email</h5>
                                        <p className="text-muted mb-0">support@exchangepro.com</p>
                                        <p className="text-muted mb-0">info@exchangepro.com</p>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <div className="flex-shrink-0">
                                        <i className="bi bi-clock-fill fs-4 text-primary"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h5 className="mb-1">Working Hours</h5>
                                        <p className="text-muted mb-0">Mon - Fri: 8:00 AM - 8:00 PM</p>
                                        <p className="text-muted mb-0">Sat - Sun: 9:00 AM - 5:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="col-lg-7">
                            <div className="card border-0 shadow-lg">
                                <div className="card-body p-5">
                                    <h3 className="mb-4 fw-bold">Send us a Message</h3>
                                    <form>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label">Your Name</label>
                                                <input type="text" className="form-control" placeholder="John Doe" />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">Email Address</label>
                                                <input type="email" className="form-control" placeholder="john@example.com" />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label">Subject</label>
                                                <input type="text" className="form-control" placeholder="How can we help?" />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label">Message</label>
                                                <textarea className="form-control" rows="5" placeholder="Type your message here..."></textarea>
                                            </div>
                                            <div className="col-12 mt-4">
                                                <button type="submit" className="btn btn-primary-custom btn-lg w-100">Send Message</button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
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

export default Contact;
