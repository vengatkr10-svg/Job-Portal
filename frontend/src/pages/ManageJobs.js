import { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/ManageJobs.css';

function ManageJobs() {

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
                    'http://127.0.0.1:8000/api/jobs/manage-jobs/',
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

            <div className="manage-jobs-container">

                <div className="manage-jobs-heading">
                    <h1>Manage My Jobs</h1>
                    <p>View all the jobs posted by your company</p>
                </div>

                {message && (
                    <p className="manage-jobs-message">{message}</p>
                )}

                <div className="manage-jobs-grid">

                    {jobs.map((job) => (

                        <div className="manage-job-card" key={job.id}>

                            <h3>{job.title}</h3>

                            <p><strong>Company:</strong> {job.company_name}</p>

                            <p><strong>Location:</strong> {job.location}</p>

                            <p><strong>Job Type:</strong> {job.job_type}</p>

                            <p><strong>Salary:</strong> {job.salary || 'Not specified'}</p>

                            <div className="manage-job-description">
                                <strong>Job Description</strong>
                                <p>{job.description}</p>
                            </div>

                            <span className="manage-job-status">
                                Active Job
                            </span>

                        </div>

                    ))}

                </div>

            </div>
        </div>
    );
}

export default ManageJobs;