import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const Rates = () => {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('bank');
    const [amountSend, setAmountSend] = useState(1000);
    const [currencySend, setCurrencySend] = useState('USD');
    const [amountReceive, setAmountReceive] = useState(920); // In specified requirements, this would be calculated
    const [currencyReceive, setCurrencyReceive] = useState('EUR');

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const handleExchange = () => {
        navigate('/confirmation', {
            state: {
                paymentMethod,
                amountSend,
                currencySend,
                amountReceive,
                currencyReceive,
                senderDetails: {
                    firstName,
                    lastName,
                    email,
                    phone,
                    address
                }
            }
        });
    };

    // Comprehensive list of currencies
    const currencies = [
        "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "HKD", "NZD", "SEK", "KRW", "SGD", "NOK", "MXN", "INR", "RUB", "ZAR", "TRY", "BRL", "TWD", "DKK", "PLN", "THB", "IDR", "HUF", "CZK", "ILS", "CLP", "PHP", "AED", "COP", "SAR", "MYR", "RON"
    ].sort();

    // Mock data for rates
    const ratesData = [
        { currency: 'USD', code: 'USA Dollar', buy: 1.05, sell: 1.08 },
        { currency: 'EUR', code: 'Euro', buy: 0.92, sell: 0.95 },
        { currency: 'GBP', code: 'British Pound', buy: 0.78, sell: 0.82 },
        { currency: 'JPY', code: 'Japanese Yen', buy: 145.20, sell: 148.50 },
        { currency: 'AUD', code: 'Australian Dollar', buy: 1.55, sell: 1.60 },
        { currency: 'CAD', code: 'Canadian Dollar', buy: 1.40, sell: 1.45 },
        { currency: 'CHF', code: 'Swiss Franc', buy: 0.88, sell: 0.91 },
        { currency: 'CNY', code: 'Chinese Yuan', buy: 7.20, sell: 7.35 },
    ];

    return (
        <div className="rates-page">
            {/* Navbar - Consistent with Index.jsx */}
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

            {/* Rates Content Section */}
            <section className="rates-section" style={{ padding: '160px 0 100px' }}>
                <div className="container">
                    <div className="row text-center mb-5">
                        <div className="col-12">
                            <h2 className="display-5 fw-bold text-dark">Today's Exchange Rates</h2>
                            <p className="lead text-muted">Stay updated with the latest currency buying and selling rates.</p>
                        </div>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="table-responsive shadow-sm p-4 bg-white rounded">
                                <table className="table table-hover align-middle">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>Currency</th>
                                            <th>Symbol</th>
                                            <th>We Buy</th>
                                            <th>We Sell</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ratesData.map((rate, index) => (
                                            <tr key={index}>
                                                <td className="fw-bold text-dark">{rate.code}</td>
                                                <td><span className="badge bg-secondary">{rate.currency}</span></td>
                                                <td className="text-success fw-bold">{rate.buy}</td>
                                                <td className="text-primary fw-bold">{rate.sell}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-center mt-3 text-muted small">* Rates are subject to change without notice. Please contact us for bulk transactions.</p>
                        </div>
                    </div>

                    {/* Exchange Form Section */}
                    <div className="row justify-content-center mt-5">
                        <div className="col-lg-8">
                            <div className="card shadow-lg border-0 rounded-lg">
                                <div className="card-header bg-dark text-white text-center py-4">
                                    <h3 className="mb-0">Currency Exchange Calculator</h3>
                                </div>
                                <div className="card-body p-5">
                                    <form>
                                        <div className="row g-3 mb-4">
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold">Amount to Send</label>
                                                <div className="input-group">
                                                    <span className="input-group-text">$</span>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        value={amountSend}
                                                        onChange={(e) => setAmountSend(e.target.value)}
                                                    />
                                                    <select
                                                        className="form-select"
                                                        style={{ maxWidth: '100px' }}
                                                        value={currencySend}
                                                        onChange={(e) => setCurrencySend(e.target.value)}
                                                    >
                                                        {currencies.map(curr => <option key={curr} value={curr}>{curr}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold">Receiver Gets (Estimated)</label>
                                                <div className="input-group">
                                                    <span className="input-group-text">€</span>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        value={amountReceive}
                                                        readOnly
                                                    />
                                                    <select
                                                        className="form-select"
                                                        style={{ maxWidth: '100px' }}
                                                        value={currencyReceive}
                                                        onChange={(e) => setCurrencyReceive(e.target.value)}
                                                    >
                                                        {currencies.map(curr => <option key={curr} value={curr}>{curr}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h5 className="mb-3 border-bottom pb-2">Sender Details</h5>
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <label className="form-label">First Name</label>
                                                    <input type="text" className="form-control" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label">Last Name</label>
                                                    <input type="text" className="form-control" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label">Email Address</label>
                                                    <input type="email" className="form-control" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label">Phone Number</label>
                                                    <input type="tel" className="form-control" placeholder="+1 234 567 890" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                                </div>
                                                <div className="col-12">
                                                    <label className="form-label">Full Address</label>
                                                    <input type="text" className="form-control" placeholder="123 Main St, New York, NY 10001" value={address} onChange={(e) => setAddress(e.target.value)} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h5 className="mb-3 border-bottom pb-2">Payment Option</h5>
                                            <div className="d-flex gap-3 flex-wrap mb-4">
                                                <div
                                                    className={`form-check custom-radio-card flex-fill p-3 border rounded cursor-pointer ${paymentMethod === 'bank' ? 'border-primary bg-light shadow-sm' : ''}`}
                                                    onClick={() => setPaymentMethod('bank')}
                                                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                                >
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="payment"
                                                        id="bank"
                                                        checked={paymentMethod === 'bank'}
                                                        onChange={() => setPaymentMethod('bank')}
                                                    />
                                                    <label className="form-check-label d-block text-center cursor-pointer" htmlFor="bank">
                                                        <i className={`bi bi-bank h4 d-block mb-2 ${paymentMethod === 'bank' ? 'text-primary' : 'text-muted'}`}></i>
                                                        <strong>Bank Transfer</strong>
                                                        <span className="d-block text-muted small">1-2 Business Days</span>
                                                    </label>
                                                </div>
                                                <div
                                                    className={`form-check custom-radio-card flex-fill p-3 border rounded cursor-pointer ${paymentMethod === 'card' ? 'border-primary bg-light shadow-sm' : ''}`}
                                                    onClick={() => setPaymentMethod('card')}
                                                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                                >
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="payment"
                                                        id="card"
                                                        checked={paymentMethod === 'card'}
                                                        onChange={() => setPaymentMethod('card')}
                                                    />
                                                    <label className="form-check-label d-block text-center cursor-pointer" htmlFor="card">
                                                        <i className={`bi bi-credit-card h4 d-block mb-2 ${paymentMethod === 'card' ? 'text-primary' : 'text-muted'}`}></i>
                                                        <strong>Debit/Credit Card</strong>
                                                        <span className="d-block text-muted small">Instant</span>
                                                    </label>
                                                </div>
                                                <div
                                                    className={`form-check custom-radio-card flex-fill p-3 border rounded cursor-pointer ${paymentMethod === 'cash' ? 'border-primary bg-light shadow-sm' : ''}`}
                                                    onClick={() => setPaymentMethod('cash')}
                                                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                                >
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="payment"
                                                        id="cash"
                                                        checked={paymentMethod === 'cash'}
                                                        onChange={() => setPaymentMethod('cash')}
                                                    />
                                                    <label className="form-check-label d-block text-center cursor-pointer" htmlFor="cash">
                                                        <i className={`bi bi-cash-stack h4 d-block mb-2 ${paymentMethod === 'cash' ? 'text-primary' : 'text-muted'}`}></i>
                                                        <strong>Cash Pickup</strong>
                                                        <span className="d-block text-muted small">At Store</span>
                                                    </label>
                                                </div>
                                            </div>

                                            {/* Dynamic Payment Details */}
                                            {paymentMethod === 'bank' && (
                                                <div className="p-3 border rounded bg-light fade-in-up">
                                                    <h6 className="mb-3"><i className="bi bi-bank me-2"></i>Bank Transfer Details</h6>
                                                    <div className="row g-3">
                                                        <div className="col-12">
                                                            <input type="text" className="form-control" placeholder="Account Holder Name" />
                                                        </div>
                                                        <div className="col-md-8">
                                                            <input type="text" className="form-control" placeholder="Account Number / IBAN" />
                                                        </div>
                                                        <div className="col-md-4">
                                                            <input type="text" className="form-control" placeholder="SWIFT / BIC" />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {paymentMethod === 'card' && (
                                                <div className="p-3 border rounded bg-light fade-in-up">
                                                    <h6 className="mb-3"><i className="bi bi-credit-card me-2"></i>Card Details</h6>
                                                    <div className="row g-3">
                                                        <div className="col-12">
                                                            <input type="text" className="form-control" placeholder="Cardholder Name" />
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="input-group">
                                                                <span className="input-group-text"><i className="bi bi-credit-card-2-front"></i></span>
                                                                <input type="text" className="form-control" placeholder="0000 0000 0000 0000" />
                                                            </div>
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type="text" className="form-control" placeholder="MM/YY" />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type="text" className="form-control" placeholder="CVV" />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {paymentMethod === 'cash' && (
                                                <div className="p-3 border rounded bg-light fade-in-up">
                                                    <h6 className="mb-3"><i className="bi bi-geo-alt me-2"></i>Select Pickup Location</h6>
                                                    <select className="form-select mb-3">
                                                        <option selected>Select a Store...</option>
                                                        <option value="1">Central Station Branch (Open 24/7)</option>
                                                        <option value="2">Downtown Mall Branch (9AM - 9PM)</option>
                                                        <option value="3">Airport Terminal 1 (Open 24/7)</option>
                                                    </select>
                                                    <div className="alert alert-info small mb-0">
                                                        <i className="bi bi-info-circle me-1"></i> Please bring a valid government-issued ID for pickup.
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-grid">
                                            <button type="button" className="btn btn-primary-custom btn-lg py-3" onClick={handleExchange}>
                                                Proceed to Exchange
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer - Consistent with Index.jsx */}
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

export default Rates;
