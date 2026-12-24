
import React, { useState, useEffect } from 'react';

import './Loginpage.css';
import { loginuser } from '../services/auth';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Loginpage = () => {
    const naviagte = useNavigate()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!formData.email.trim() || !formData.password) {
            setMessage('All fields are required');
            return;
        }
        // console.log(formData)

        try {
            setLoading(true);

            const response = await loginuser(formData);

            console.log(response);
            if (response.message || 'Login successful') {
                setMessage(response.message || 'Login successful');
                naviagte("/dashboard")
            }

        } catch (error) {
            setMessage(
                error.response?.data?.detail || 'Login failed'
            );
        } finally {
            setLoading(false);
        }
    };

    const isSuccessMessage = message.toLowerCase().includes('success');

    return (
        <main className="page-centered login-container">
            <div className="surface-card auth-card">
                <div className="card-header card-header-center">
                    <span className="brand-mark auth-brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 11l3 3L22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                        </svg>
                    </span>
                    <h1 className="card-title">Welcome back</h1>
                    <p className="card-subtitle">Sign in to your account to manage your tasks</p>
                </div>

                <form
                    className="form-stack login-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="you@example.com"
                            name="email"
                            id="email"
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            placeholder="Enter your password"
                            name="password"
                            id="password"
                            autoComplete="current-password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    {message && (
                        <p
                            className={`form-alert ${isSuccessMessage ? 'form-alert-success' : 'form-alert-error'}`}
                            role="status"
                            aria-live="polite"
                        >
                            {message}
                        </p>
                    )}

                    <input
                        type="submit"
                        className="btn btn-primary btn-block"
                        value={loading ? 'Logging in...' : 'Login'}
                        disabled={loading}
                    />
                </form>

                <p className="card-footer">
                    Don&apos;t have an account?{' '}
                    <Link to="/register" className="text-link">
                        Create an account
                    </Link>
                </p>
            </div>
        </main>
    );
};

export default Loginpage;
