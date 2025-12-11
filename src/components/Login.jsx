import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../assets/style/style.css';

const Login = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('login');
    const [isLoading, setIsLoading] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState(''); // 'success' or 'danger'

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const showToast = (message, type) => {
        setToastMessage(message);
        setToastType(type);
        setTimeout(() => setToastMessage(''), 3000);
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            if (email && password) {
                showToast('Login Successful! Redirecting...', 'success');
                setTimeout(() => navigate('/'), 1500); // Redirect to home
            } else {
                showToast('Please fill in all fields.', 'danger');
            }
        }, 1500);
    };

    const handleSignup = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            if (fullName && email && password && confirmPassword) {
                if (password !== confirmPassword) {
                    showToast('Passwords do not match!', 'danger');
                    return;
                }
                showToast('Account created successfully! Please login.', 'success');
                setActiveTab('login'); // Switch to login tab
            } else {
                showToast('Please fill in all fields.', 'danger');
            }
        }, 1500);
    };

    return (
        <div className="login-page">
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

            {/* Main Content */}
            <section className="login-section d-flex align-items-center" style={{ minHeight: '100vh', paddingTop: '100px', backgroundColor: '#f0f2f5' }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-5 col-md-7">

                            {/* Toast Notification */}
                            {toastMessage && (
                                <div className={`alert alert-${toastType} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-5 shadow`} style={{ zIndex: 1050 }} role="alert">
                                    {toastMessage}
                                    <button type="button" className="btn-close" onClick={() => setToastMessage('')}></button>
                                </div>
                            )}

                            <div className="card shadow-lg border-0 rounded-lg overflow-hidden">
                                <div className="card-header bg-white p-0">
                                    <div className="row g-0">
                                        <div className="col-6">
                                            <button
                                                className={`btn w-100 py-3 fw-bold rounded-0 ${activeTab === 'login' ? 'btn-primary-custom text-dark' : 'btn-light text-muted'}`}
                                                onClick={() => setActiveTab('login')}
                                                style={{ borderBottom: activeTab === 'login' ? '3px solid #004d40' : 'none' }}
                                            >
                                                Login
                                            </button>
                                        </div>
                                        <div className="col-6">
                                            <button
                                                className={`btn w-100 py-3 fw-bold rounded-0 ${activeTab === 'signup' ? 'btn-primary-custom text-dark' : 'btn-light text-muted'}`}
                                                onClick={() => setActiveTab('signup')}
                                                style={{ borderBottom: activeTab === 'signup' ? '3px solid #004d40' : 'none' }}
                                            >
                                                Sign Up
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-body p-5">
                                    <div className="text-center mb-4">
                                        <h3 className="fw-bold text-dark">{activeTab === 'login' ? 'Welcome Back!' : 'Create Account'}</h3>
                                        <p className="text-muted">{activeTab === 'login' ? 'Login to manage your transactions.' : 'Join us for the best exchange rates.'}</p>
                                    </div>

                                    {/* Login Form */}
                                    {activeTab === 'login' && (
                                        <form onSubmit={handleLogin} className="fade-in-up">
                                            <div className="mb-3">
                                                <label className="form-label">Email Address</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light"><i className="bi bi-envelope"></i></span>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="name@example.com"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Password</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light"><i className="bi bi-lock"></i></span>
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        placeholder="••••••••"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center mb-4">
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" id="rememberMe" />
                                                    <label className="form-check-label small" htmlFor="rememberMe">Remember me</label>
                                                </div>
                                                <a href="#" className="small text-decoration-none text-primary">Forgot Password?</a>
                                            </div>
                                            <div className="d-grid">
                                                <button type="submit" className="btn btn-primary-custom py-2" disabled={isLoading}>
                                                    {isLoading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-box-arrow-in-right me-2"></i>}
                                                    {isLoading ? 'Logging In...' : 'Login'}
                                                </button>
                                            </div>
                                        </form>
                                    )}

                                    {/* Signup Form */}
                                    {activeTab === 'signup' && (
                                        <form onSubmit={handleSignup} className="fade-in-up">
                                            <div className="mb-3">
                                                <label className="form-label">Full Name</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light"><i className="bi bi-person"></i></span>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="John Doe"
                                                        value={fullName}
                                                        onChange={(e) => setFullName(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Email Address</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light"><i className="bi bi-envelope"></i></span>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="name@example.com"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Password</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light"><i className="bi bi-lock"></i></span>
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        placeholder="••••••••"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="mb-4">
                                                <label className="form-label">Confirm Password</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light"><i className="bi bi-check2-circle"></i></span>
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        placeholder="••••••••"
                                                        value={confirmPassword}
                                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="d-grid">
                                                <button type="submit" className="btn btn-primary-custom py-2" disabled={isLoading}>
                                                    {isLoading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-person-plus me-2"></i>}
                                                    {isLoading ? 'Creating Account...' : 'Sign Up'}
                                                </button>
                                            </div>
                                        </form>
                                    )}

                                    <div className="text-center mt-4">
                                        <p className="text-muted small mb-0">Or continue with</p>
                                        <div className="d-flex justify-content-center gap-3 mt-3">
                                            <button className="btn btn-outline-secondary rounded-circle p-2"><i className="bi bi-google"></i></button>
                                            <button className="btn btn-outline-secondary rounded-circle p-2"><i className="bi bi-facebook"></i></button>
                                            <button className="btn btn-outline-secondary rounded-circle p-2"><i className="bi bi-apple"></i></button>
                                        </div>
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

export default Login;
