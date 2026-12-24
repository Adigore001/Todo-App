
import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { Link, useNavigate } from 'react-router-dom';
import { delete_task, get_data } from '../services/tasks';
import { logoutuser } from '../services/auth';

const Dashboard = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [tasks, setTasks] = useState([]);

    // Fetch dashboard data
    const fetchData = async () => {
        try {
            const response = await get_data();

            setUser(response.data.userData.name);
            setTasks(response.data.taskData);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Edit task
    const handleEdit = (id) => {
        navigate(`/edit-task/${id}`);
    };

    // Delete task
    const handleDelete = async (id) => {
        const confirm = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirm) return;

        try {
            const response = await delete_task(id);

            if (response.status === 200) {
                alert('Task Deleted Successfully');
                fetchData();
            }
        } catch (error) {
            console.log(error);
            alert('Task deletion failed');
        }
    };

    // Logout
    const handleLogout = async () => {
        const confirm = window.confirm(
            'Are you sure you want to logout?'
        );

        if (!confirm) return;

        try {
            await logoutuser();
            navigate('/');
        } catch (error) {
            console.log(error);
            alert('Logout failed');
        }
    };

    return (
        <div className="app-shell dashboard">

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
                            className="btn btn-secondary btn-sm logout-btn"
                            onClick={handleLogout}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                            <span>Logout</span>
                        </button>
                    </div>

                </nav>
            </header>

            <main className="dashboard-content">

                <section className="dashboard-header">

                    <div className="dashboard-heading">
                        <h1>Welcome, {user || 'User'}</h1>
                        <p>Manage your daily tasks</p>
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary add-btn"
                        onClick={() => navigate('/add-task')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        <span>Add Task</span>
                    </button>

                </section>

                <section className="task-container" aria-labelledby="tasks-heading">

                    <div className="task-section-header">
                        <h2 id="tasks-heading">My Tasks</h2>
                        <span className="task-count">{tasks.length}</span>
                    </div>

                    {tasks.length === 0 ? (

                        <div className="empty-state">
                            <span className="empty-state-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="16" rx="2" />
                                    <line x1="8" y1="10" x2="16" y2="10" />
                                    <line x1="8" y1="14" x2="13" y2="14" />
                                </svg>
                            </span>

                            <h3>No tasks found</h3>
                            <p>Get started by creating your first task to stay organized.</p>

                            <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => navigate('/add-task')}
                            >
                                + Add Task
                            </button>
                        </div>

                    ) : (

                        <div className="task-list">

                            {tasks.map((task) => (

                                <article className="task-card" key={task.id}>

                                    <div className="task-info">
                                        <h3>{task.title}</h3>
                                        <p>{task.description}</p>
                                    </div>

                                    <div className="task-actions">

                                        <button
                                            type="button"
                                            className="btn btn-secondary btn-sm edit-btn"
                                            onClick={() => handleEdit(task.id)}
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M12 20h9" />
                                                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                            </svg>
                                            <span>Edit</span>
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-danger-outline btn-sm delete-btn"
                                            onClick={() => handleDelete(task.id)}
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <polyline points="3 6 5 6 21 6" />
                                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                <path d="M10 11v6" />
                                                <path d="M14 11v6" />
                                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                            </svg>
                                            <span>Delete</span>
                                        </button>

                                    </div>
                                </article>

                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
};

export default Dashboard;
