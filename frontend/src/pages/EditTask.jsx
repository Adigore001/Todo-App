import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './EditTask.css'

import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetch_Task_Data, update_task } from '../services/tasks'

const EditTask = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    // console.log(id)

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState("")

    useEffect(() => {
        const fetchData = async (id) => {
            try {
                const response = await fetch_Task_Data(id)
                setTitle(response.data.task.title);
                setDescription(response.data.task.description);
            }
            catch (err) {
                console.log(err);

            }

        }
        fetchData(id)
    }, [])

    const SubmitHandler = async (e) => {
        e.preventDefault()
        try {
            const data = {
                title: title,
                description: description
            }

            console.log(data);

            const response = await update_task(id, data)
            console.log(response);
            alert("Task updated successfully!");

            navigate("/dashboard");


        }
        catch (err) {
            // console.log(err);
            if (err.response) {
                console.log(err.response.data);
                alert(err.response.data.detail || "Something went wrong");
            }
            else {
                alert("Server is not responding");
            }

        }

    }
    return (
        <div className="app-shell">
            <header className="navbar">
                <nav className="navbar-inner" aria-label="Primary">
                    <Link to="/dashboard" className="brand">
                        <span className="brand-mark" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 11l3 3L22 4" />
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                            </svg>
                        </span>
                        <span>My Todo App</span>
                    </Link>

                    <div className="nav-actions">
                        <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate('/dashboard')}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                </nav>
            </header>

            <main className="page-centered page-centered-with-nav update-container">
                <div className="surface-card task-form-card">
                    <div className="card-header">
                        <h1 className="card-title">Update Task</h1>
                        <p className="card-subtitle">Edit the title or description and save your changes.</p>
                    </div>

                    <form className="form-stack" onSubmit={SubmitHandler}>
                        <div className="form-group">
                            <label htmlFor="edit-task-title" className="form-label">Task Title</label>
                            <input
                                id="edit-task-title"
                                type="text"
                                className="form-input"
                                placeholder="Task Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="edit-task-description" className="form-label">Description</label>
                            <textarea
                                id="edit-task-description"
                                className="form-textarea"
                                placeholder="Task Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => navigate('/dashboard')}
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Update Task
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default EditTask
