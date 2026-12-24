import React, { useState } from 'react'
import './AddTask.css'
import { add_task } from '../services/tasks.js'
import { Link, useNavigate } from 'react-router-dom'

const AddTask = () => {
    const navigate = useNavigate()

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        const new_Task = {
            title: title,
            description: description
        }
        try {
            const response = await add_task(new_Task)
            console.log(response)
            if (response.status === 200) {
                setTitle("");
                setDescription("");
                navigate('/dashboard')
            }


        } catch (err) {
            alert(err.response.data.detail);
            navigate("/")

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

            <main className="page-centered page-centered-with-nav add-task-container">
                <div className="surface-card task-form-card">
                    <div className="card-header">
                        <h1 className="card-title">Add New Task</h1>
                        <p className="card-subtitle">Create a clear title and description to track your work.</p>
                    </div>

                    <form className="form-stack" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="task-title" className="form-label">Task Title</label>
                            <input
                                id="task-title"
                                type="text"
                                className="form-input"
                                placeholder="Enter task title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="task-description" className="form-label">Description</label>
                            <textarea
                                id="task-description"
                                className="form-textarea"
                                placeholder="Enter task description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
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
                                Add Task
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default AddTask
