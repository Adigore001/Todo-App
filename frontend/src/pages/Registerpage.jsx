
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Registerpage.css'
import { registerUser } from '../services/auth'

const Registerpage = () => {

    const [formData, setformData] = useState({
        name: '',
        email: '',
        password: '',
        confirm_password: ''
    })

    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        setformData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setMessage('')

        // Empty field validation
        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirm_password
        ) {
            setMessage("All fields are required")
            return
        }

        // Password validation
        if (formData.password !== formData.confirm_password) {
            setMessage("Passwords do not match")
            return
        }

        try {
            setLoading(true)

            const response = await registerUser({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            })

            console.log(response)

            setMessage(response.message || "Registration successful!")

            setformData({
                name: '',
                email: '',
                password: '',
                confirm_password: ''
            })

        } catch (error) {

            console.log(error.response?.data)

            if (error.response) {
                setMessage(
                    error.response.data.detail ||
                    "Registration failed"
                )
            } else {
                setMessage("Unable to connect to server")
            }

        } finally {
            setLoading(false)
        }
    }

    const isSuccessMessage = message.toLowerCase().includes('success')

    return (
        <main className='page-centered register-container'>
            <div className="surface-card auth-card">
                <div className="card-header card-header-center">
                    <span className="brand-mark auth-brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 11l3 3L22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                        </svg>
                    </span>
                    <h1 className="card-title">Create Account</h1>
                    <p className="card-subtitle">Start organizing your tasks in seconds</p>
                </div>

                <form
                    className="form-stack register-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">Full name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-input"
                            placeholder="Jane Doe"
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-email" className="form-label">Email address</label>
                        <input
                            type="email"
                            id="register-email"
                            name="email"
                            className="form-input"
                            placeholder="you@example.com"
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-password" className="form-label">Password</label>
                        <input
                            type="password"
                            id="register-password"
                            name="password"
                            className="form-input"
                            placeholder="Create a password"
                            autoComplete="new-password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirm_password" className="form-label">Confirm password</label>
                        <input
                            type="password"
                            id="confirm_password"
                            name="confirm_password"
                            className="form-input"
                            placeholder="Re-enter your password"
                            autoComplete="new-password"
                            value={formData.confirm_password}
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

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="card-footer">
                    Already have an account?{' '}
                    <Link to="/login" className="text-link">
                        Sign in
                    </Link>
                </p>
            </div>
        </main>
    )
}

export default Registerpage
