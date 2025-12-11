import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const Confirmation = () => {
    const location = useLocation();
    const { paymentMethod, amountSend, currencySend, amountReceive, currencyReceive } = location.state || {
        paymentMethod: 'bank',
        amountSend: 1000,
        currencySend: 'USD',
        amountReceive: 920,
        currencyReceive: 'EUR'
    };

    const transactionId = "TXN-" + Math.floor(Math.random() * 1000000000);
    const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const deliveryDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="confirmation-page">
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
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <Link to="/login" className="btn btn-primary-custom ms-lg-3">Login</Link>
                    </div>
                </div>
            </nav>

            <section className="confirmation-section" style={{ padding: '120px 0 100px' }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="card shadow-lg border-0 rounded-lg">
                                <div className="card-header bg-success text-white text-center py-5">
                                    <i className="bi bi-check-circle-fill display-1 mb-3"></i>
                                    <h2 className="mb-0">Transaction Confirmed!</h2>
                                    <p className="mb-0 mt-2">Your exchange request has been successfully submitted.</p>
                                </div>
                                <div className="card-body p-5">
                                    <div className="row mb-4 border-bottom pb-4">
                                        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                                            <p className="text-muted mb-1">Transaction ID</p>
                                            <h5 className="fw-bold text-dark">{transactionId}</h5>
                                        </div>
                                        <div className="col-md-6 text-center text-md-end">
                                            <p className="text-muted mb-1">Date & Time</p>
                                            <h5 className="fw-bold text-dark">{currentDate}</h5>
                                        </div>
                                    </div>

                                    {/* Sender Details */}
                                    {location.state?.senderDetails && (
                                        <div className="mb-5 bg-light p-4 rounded text-center text-md-start">
                                            <h5 className="mb-3 border-bottom pb-2">Sender Information</h5>
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <small className="text-muted d-block">Full Name</small>
                                                    <span className="fw-bold">{location.state.senderDetails.firstName} {location.state.senderDetails.lastName}</span>
                                                </div>
                                                <div className="col-md-6">
                                                    <small className="text-muted d-block">Email Address</small>
                                                    <span className="fw-bold">{location.state.senderDetails.email}</span>
                                                </div>
                                                <div className="col-md-6">
                                                    <small className="text-muted d-block">Phone Number</small>
                                                    <span className="fw-bold">{location.state.senderDetails.phone}</span>
                                                </div>
                                                <div className="col-md-6">
                                                    <small className="text-muted d-block">Address</small>
                                                    <span className="fw-bold">{location.state.senderDetails.address}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="row g-4 mb-5">
                                        <div className="col-md-6">
                                            <div className="p-4 bg-light rounded text-center">
                                                <p className="text-muted mb-2">You Sent</p>
                                                <h3 className="fw-bold text-danger">{amountSend} <span className="fs-6 text-muted">{currencySend}</span></h3>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="p-4 bg-light rounded text-center">
                                                <p className="text-muted mb-2">Receiver Gets</p>
                                                <h3 className="fw-bold text-success">{amountReceive} <span className="fs-6 text-muted">{currencyReceive}</span></h3>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mb-5">
                                        <h5 className="mb-3 border-bottom pb-2">Payment & Delivery Details</h5>

                                        {paymentMethod === 'bank' && (
                                            <div className="bg-light p-3 rounded">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="bi bi-bank fs-4 text-primary me-3"></i>
                                                    <div>
                                                        <h6 className="mb-0">Bank Transfer Initiated</h6>
                                                        <small className="text-muted">Funds will be transferred to the provided account.</small>
                                                    </div>
                                                </div>
                                                <ul className="list-group list-group-flush bg-transparent">
                                                    <li className="list-group-item bg-transparent d-flex justify-content-between px-0">
                                                        <span>Estimated Delivery</span>
                                                        <span className="fw-bold text-dark">1-2 Business Days ({deliveryDate})</span>
                                                    </li>
                                                    <li className="list-group-item bg-transparent d-flex justify-content-between px-0">
                                                        <span>Status</span>
                                                        <span className="badge bg-warning text-dark">Processing</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        )}

                                        {paymentMethod === 'card' && (
                                            <div className="bg-light p-3 rounded">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="bi bi-credit-card fs-4 text-primary me-3"></i>
                                                    <div>
                                                        <h6 className="mb-0">Card Payment Successful</h6>
                                                        <small className="text-muted">Your card has been charged successfully.</small>
                                                    </div>
                                                </div>
                                                <ul className="list-group list-group-flush bg-transparent">
                                                    <li className="list-group-item bg-transparent d-flex justify-content-between px-0">
                                                        <span>Delivery Status</span>
                                                        <span className="fw-bold text-success">Instant Transfer</span>
                                                    </li>
                                                    <li className="list-group-item bg-transparent d-flex justify-content-between px-0">
                                                        <span>Receipt Sent To</span>
                                                        <span className="fw-bold text-dark">Email provided</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        )}

                                        {paymentMethod === 'cash' && (
                                            <div className="bg-light p-3 rounded">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="bi bi-cash-stack fs-4 text-primary me-3"></i>
                                                    <div>
                                                        <h6 className="mb-0">Cash Pickup Ready</h6>
                                                        <small className="text-muted">Please visit the selected store to complete the transaction.</small>
                                                    </div>
                                                </div>
                                                <ul className="list-group list-group-flush bg-transparent">
                                                    <li className="list-group-item bg-transparent d-flex justify-content-between px-0">
                                                        <span>Pickup Available By</span>
                                                        <span className="fw-bold text-dark">Today, 5:00 PM</span>
                                                    </li>
                                                    <li className="list-group-item bg-transparent d-flex justify-content-between px-0">
                                                        <span>Requirement</span>
                                                        <span className="fw-bold text-dark">Valid Government ID + Transaction ID</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        )}
                                    </div>

                                    <div className="d-grid gap-2 no-print">
                                        <button className="btn btn-primary-custom py-3" onClick={() => window.print()}>
                                            <i className="bi bi-printer me-2"></i> Print Receipt
                                        </button>
                                        <Link to="/rates" className="btn btn-outline-secondary py-3">
                                            Make Another Transaction
                                        </Link>
                                    </div>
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

export default Confirmation;
