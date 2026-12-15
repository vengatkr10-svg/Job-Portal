import { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/AdminManageJobs.css';

function AdminManageJobs() {
    const [jobs, setJobs] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            const accessToken = sessionStorage.getItem('access');

            if (!accessToken) {
                setMessage('Please Login First!');
                return;
            }

            try {
                setMessage('Loading Jobs...');

                const response = await fetch(
                    'http://127.0.0.1:8000/api/jobs/admin-manage-jobs/',
                    {
                        headers: {
                            'Authorization': `Bearer ${accessToken}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setJobs(data);
                    setMessage(
                        data.length === 0 ? 'No Jobs Found!' : ''
                    );
                } else {
                    setMessage('Unable to load jobs!');
                }
            } catch (error) {
                setMessage('Backend Server Connection Failed');
            }
        };

        fetchJobs();
    }, []);

    return (
        <div>
            <Header />

            <div className="admin-manage-jobs">
                <h1>Manage All Jobs</h1>

                <p className="admin-jobs-subtitle">
                    View all jobs posted by recruiters.
                </p>

                <p className="admin-jobs-message">{message}</p>

                <div className="admin-jobs-grid">
                    {jobs.map((job) => (
                        <div className="admin-job-card" key={job.id}>
                            <h3>{job.title}</h3>

                            <p><strong>Company:</strong> {job.company_name}</p>
                            <p><strong>Location:</strong> {job.location}</p>
                            <p><strong>Job Type:</strong> {job.job_type}</p>
                            <p><strong>Salary:</strong> {job.salary || 'Not Specified'}</p>

                            <div className="admin-job-description">
                                <strong>Description:</strong>
                                <p>{job.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AdminManageJobs;