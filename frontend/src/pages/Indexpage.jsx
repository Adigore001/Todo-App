import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Indexpage.css'
import { useEffect } from 'react'
import axios from 'axios'

const Indexpage = () => {
    const navigate = useNavigate()
    const checkLogin = async () => {
        try {
            const resp = await axios.get(
                "http://localhost:8000/is_login",
                {
                    withCredentials: true
                }
            );


            if (resp.data.logged_in) {
                console.log("User logged in");
                navigate('/dashboard')
            }

        } catch (e) {
            // console.log(e);
            navigate("/login");
        }
    };

    useEffect(() => {
        checkLogin();
    }, []);
    return (
        <main className="page-centered">
            <div className="surface-card auth-card index-container">
                <div className="card-header card-header-center">
                    <span className="brand-mark index-brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 11l3 3L22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                        </svg>
                    </span>
                    <h1 className="card-title">My Todo App</h1>
                    <p className="card-subtitle">
                        Organize your day, prioritize work, and keep every task in one focused workspace.
                    </p>
                </div>

                <div className="index-actions">
                    <button
                        type="button"
                        className="btn btn-primary btn-block"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary btn-block"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                </div>
            </div>
        </main>
    )
}

export default Indexpage
