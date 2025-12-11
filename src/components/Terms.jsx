import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const Terms = () => {
    return (
        <div className="terms-page">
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
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <Link to="/login" className="btn btn-primary-custom ms-lg-3">Login</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="terms-hero text-white text-center py-5" style={{ backgroundColor: '#004d40', marginTop: '76px' }}>
                <div className="container py-5">
                    <h1 className="display-4 fw-bold">Terms of Service</h1>
                    <p className="lead">Please read these terms carefully before using our services.</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="bg-white p-5 rounded shadow-sm border">
                                <h4 className="fw-bold mb-3">1. Acceptance of Terms</h4>
                                <p className="text-muted mb-4">
                                    By accessing and using ExchangePro ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                                </p>

                                <h4 className="fw-bold mb-3">2. Service Description</h4>
                                <p className="text-muted mb-4">
                                    ExchangePro provides currency exchange and money transfer services. We reserve the right to modify, suspend, or discontinue the Service at any time with or without notice. We provide live exchange rates which are subject to market fluctuations.
                                </p>

                                <h4 className="fw-bold mb-3">3. User Responsibilities</h4>
                                <p className="text-muted mb-4">
                                    You agree to provide accurate, current, and complete information during the registration and transaction process. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer.
                                </p>

                                <h4 className="fw-bold mb-3">4. Fees and Charges</h4>
                                <p className="text-muted mb-4">
                                    While we strive for transparency, certain transactions may be subject to fees. These fees will be clearly displayed before you confirm your transaction. Your bank or card issuer may also charge additional fees which are outside of our control.
                                </p>

                                <h4 className="fw-bold mb-3">5. Privacy and Data Security</h4>
                                <p className="text-muted mb-4">
                                    Your privacy is important to us. Our Privacy Policy explains how we collect, use, and disclose information about you. By using our Service, you agree that we can use such data in accordance with our privacy policy.
                                </p>

                                <h4 className="fw-bold mb-3">6. Limitation of Liability</h4>
                                <p className="text-muted mb-4">
                                    In no event shall ExchangePro be liable for any direct, indirect, incidental, special, consequential, or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data, or other intangible losses resulting from the use of inability to use the service.
                                </p>

                                <div className="mt-5 border-top pt-4">
                                    <p className="small text-muted">Last Updated: October 24, 2024</p>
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

export default Terms;
