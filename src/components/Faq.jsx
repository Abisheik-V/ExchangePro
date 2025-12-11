import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const Faq = () => {
    return (
        <div className="faq-page">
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
            <section className="faq-hero text-white text-center py-5" style={{ backgroundColor: '#004d40', marginTop: '76px' }}>
                <div className="container py-5">
                    <h1 className="display-4 fw-bold">Frequently Asked Questions</h1>
                    <p className="lead">Find answers to common questions about our services and processes.</p>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="accordion" id="faqAccordion">

                                {/* Item 1 */}
                                <div className="accordion-item mb-3 border bg-light shadow-sm rounded overflow-hidden">
                                    <h2 className="accordion-header" id="headingOne">
                                        <button className="accordion-button collapsed fw-bold text-dark bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                                            How do I exchange currency?
                                        </button>
                                    </h2>
                                    <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body text-muted bg-white">
                                            Simply visit our "Live Rates" page, enter the amount you wish to exchange, select your currency pair, and choose your preferred payment method. Follow the on-screen instructions to complete the transaction.
                                        </div>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="accordion-item mb-3 border bg-light shadow-sm rounded overflow-hidden">
                                    <h2 className="accordion-header" id="headingTwo">
                                        <button className="accordion-button collapsed fw-bold text-dark bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                            What are your exchange fees?
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body text-muted bg-white">
                                            We pride ourselves on offering competitive rates with zero hidden fees. The rate you see on our calculator is the rate you get. Some bank transfers may incur a small processing fee from your bank's side.
                                        </div>
                                    </div>
                                </div>

                                {/* Item 3 */}
                                <div className="accordion-item mb-3 border bg-light shadow-sm rounded overflow-hidden">
                                    <h2 className="accordion-header" id="headingThree">
                                        <button className="accordion-button collapsed fw-bold text-dark bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                            How long does a transfer take?
                                        </button>
                                    </h2>
                                    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body text-muted bg-white">
                                            Transfer times vary by method. Card payments and cash pickups are typically instant. Bank transfers usually take 1-2 business days depending on the banks involved.
                                        </div>
                                    </div>
                                </div>

                                {/* Item 4 */}
                                <div className="accordion-item mb-3 border bg-light shadow-sm rounded overflow-hidden">
                                    <h2 className="accordion-header" id="headingFour">
                                        <button className="accordion-button collapsed fw-bold text-dark bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                            Is my money safe?
                                        </button>
                                    </h2>
                                    <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body text-muted bg-white">
                                            Absolutely. We use bank-grade encryption and security protocols to protect your personal and financial information. We are fully licensed and regulated.
                                        </div>
                                    </div>
                                </div>

                                {/* Item 5 */}
                                <div className="accordion-item mb-3 border bg-light shadow-sm rounded overflow-hidden">
                                    <h2 className="accordion-header" id="headingFive">
                                        <button className="accordion-button collapsed fw-bold text-dark bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                                            Can I cancel a transaction?
                                        </button>
                                    </h2>
                                    <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body text-muted bg-white">
                                            If the transaction has not yet been processed, you may be able to cancel it by contacting our support team immediately. Once funds have been sent, the transaction cannot be reversed.
                                        </div>
                                    </div>
                                </div>

                            </div>

                            <div className="text-center mt-5">
                                <p className="text-muted">Still have questions?</p>
                                <Link to="/contact" className="btn btn-outline-primary">Contact Support</Link>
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

export default Faq;
