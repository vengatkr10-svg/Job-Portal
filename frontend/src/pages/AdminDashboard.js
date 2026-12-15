import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import '../styles/AdminDashboard.css';

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            const accessToken = sessionStorage.getItem('access');

            if (!accessToken) {
                setMessage('Please Login First!');
                return;
            }

            try {
                const response = await fetch(
                    'http://127.0.0.1:8000/api/jobs/dashboard/',
                    {
                        headers: {
                            'Authorization': `Bearer ${accessToken}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setDashboard(data);
                } else {
                    setMessage('Unable to load dashboard!');
                }

            } catch (error) {
                setMessage('Backend Server Connection Failed');
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div>
            <Header />

            <div className="admin-dashboard">

                <h1>Admin Dashboard</h1>

                <p className="admin-welcome">
                    Welcome to Job Portal Administration!
                </p>

                <p className="admin-message">{message}</p>

                {dashboard && (
                    <div className="admin-stats">

                        <div className="admin-stat-card">
                            <h3>Total Jobs</h3>
                            <p>{dashboard.total_jobs}</p>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Total Applications</h3>
                            <p>{dashboard.total_applications}</p>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Pending</h3>
                            <p>{dashboard.pending_applications}</p>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Accepted</h3>
                            <p>{dashboard.accepted_applications}</p>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Rejected</h3>
                            <p>{dashboard.rejected_applications}</p>
                        </div>

                    </div>
                )}

                <div className="admin-actions">

                    <div className="admin-action-card">
                        <h3>Manage Users</h3>
                        <p>View and manage registered users.</p>

                        <Link to="/manage-users">
                            <button>Manage Users</button>
                        </Link>
                    </div>

                    <div className="admin-action-card">
                        <h3>Manage Jobs</h3>
                        <p>View and manage all posted jobs.</p>

                        <Link to="/admin-manage-jobs">
                            <button>Manage Jobs</button>
                        </Link>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;