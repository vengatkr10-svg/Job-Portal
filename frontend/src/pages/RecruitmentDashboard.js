import { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/RecruitmentDashboard.css';

function RecruitmentDashboard() {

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
                setMessage('Loading Dashboard...');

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
                    setMessage('');
                } else {
                    setMessage('Unable to load dashboard!');
                }

            } catch (error) {
                setMessage('Backend Server Connection Failed');
            }
        };

        fetchDashboard();
    }, []);

    const statistics = dashboard ? [
        {
            title: 'Total Jobs',
            value: dashboard.total_jobs,
            className: 'total-jobs'
        },
        {
            title: 'Total Applications',
            value: dashboard.total_applications,
            className: 'total-applications'
        },
        {
            title: 'Pending Applications',
            value: dashboard.pending_applications,
            className: 'pending-applications'
        },
        {
            title: 'Accepted Applications',
            value: dashboard.accepted_applications,
            className: 'accepted-applications'
        },
        {
            title: 'Rejected Applications',
            value: dashboard.rejected_applications,
            className: 'rejected-applications'
        }
    ] : [];

    return (
        <div>
            <Header />

            <div className="recruitment-dashboard-container">

                <div className="recruitment-dashboard-heading">
                    <h1>Recruitment Dashboard</h1>
                    <p>Track your jobs and application statistics</p>
                </div>

                {message && (
                    <p className="recruitment-dashboard-message">
                        {message}
                    </p>
                )}

                {dashboard && (
                    <div className="recruitment-stats-grid">

                        {statistics.map((item, index) => (
                            <div
                                className={`recruitment-stat-card ${item.className}`}
                                key={index}
                            >
                                <div className="recruitment-stat-icon">
                                    {['💼', '📄', '⏳', '✅', '❌'][index]}
                                </div>

                                <h3>{item.title}</h3>

                                <h2>{item.value}</h2>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default RecruitmentDashboard;