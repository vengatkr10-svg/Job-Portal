import { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/MyApplications.css';

function MyApplications() {

    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState('');

    const fetchApplications = async () => {

        const accessToken = sessionStorage.getItem('access');

        if (!accessToken) {
            setMessage('Please Login First!');
            return;
        }

        try {
            setMessage('Loading Applications...');

            const response = await fetch(
                'http://127.0.0.1:8000/api/jobs/applications/',
                {
                    headers: {
                        'Authorization': `Bearer ${accessToken}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                setApplications(data);
                setMessage(data.length === 0 ? 'No Applications Found!' : '');
            } else {
                setMessage('Unable to load applications!');
            }

        } catch (error) {
            setMessage('Backend Server Connection Failed');
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    return (
        <div>
            <Header />

            <div className="my-applications-container">

                <div className="my-applications-heading">
                    <h1>My Applications</h1>
                    <p>Track the status of your job applications</p>
                </div>

                {message && (
                    <p className="my-applications-message">{message}</p>
                )}

                <div className="my-applications-grid">

                    {applications.map((application) => (

                        <div className="my-application-card" key={application.id}>

                            <div className="my-application-header">
                                <h3>Job ID: {application.job}</h3>

                                <span className={`my-application-status ${application.status.toLowerCase()}`}>
                                    {application.status}
                                </span>
                            </div>

                            <div className="my-application-details">

                                <p>
                                    <strong>Application ID:</strong> {application.id}
                                </p>

                                <p>
                                    <strong>Applied Date:</strong>{' '}
                                    {new Date(application.applied_at).toLocaleDateString()}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </div>
    );
}

export default MyApplications;