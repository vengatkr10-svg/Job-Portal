import { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/ViewApplications.css';

function ViewApplications() {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState('');
    const [selectedStatus, setSelectedStatus] = useState({});

    const accessToken = sessionStorage.getItem('access');

    useEffect(() => {
        const fetchApplications = async () => {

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

                    const statusData = {};
                    data.forEach(application => {
                        statusData[application.id] = application.status;
                    });

                    setSelectedStatus(statusData);

                    setMessage(
                        data.length === 0 ? 'No Applications Found!' : ''
                    );
                } else {
                    setMessage('Unable to load applications!');
                }

            } catch (error) {
                setMessage('Backend Server Connection Failed');
            }
        };

        fetchApplications();

    }, [accessToken]);

    const handleStatusChange = (e, applicationId) => {
        setSelectedStatus({
            ...selectedStatus,
            [applicationId]: e.target.value
        });
    };

    const updateStatus = async (applicationId) => {

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/jobs/applications/${applicationId}/status/`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({
                        status: selectedStatus[applicationId]
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setApplications(prevApplications =>
                    prevApplications.map(application =>
                        application.id === applicationId
                            ? { ...application, status: data.status }
                            : application
                    )
                );

                setMessage('Application Status Updated Successfully!');
            } else {
                setMessage('Status Update Failed!');
            }

        } catch (error) {
            setMessage('Backend Server Connection Failed!');
        }
    };

    return (
        <div>
            <Header />

            <div className="view-applications-container">

                <div className="view-applications-heading">
                    <h1>Job Applications</h1>
                    <p>Review applications and manage candidate status</p>
                </div>

                {message && (
                    <p className="applications-message">{message}</p>
                )}

                <div className="applications-grid">

                    {applications.map((application) => (

                        <div className="application-card" key={application.id}>

                            <div className="application-card-header">
                                <h3>Application #{application.id}</h3>
                                <span className={`application-status ${application.status.toLowerCase()}`}>
                                    {application.status}
                                </span>
                            </div>

                            <div className="application-details">

                                <p>
                                    <strong>Job ID:</strong> {application.job}
                                </p>

                                <p>
                                    <strong>Applicant ID:</strong> {application.applicant}
                                </p>

                                <p>
                                    <strong>Applied Date:</strong>{' '}
                                    {new Date(application.applied_at).toLocaleDateString()}
                                </p>

                            </div>

                            <div className="application-update">

                                <label>Update Application Status</label>

                                <select
                                    value={selectedStatus[application.id] || application.status}
                                    onChange={(e) =>
                                        handleStatusChange(e, application.id)
                                    }
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Accepted">Accepted</option>
                                    <option value="Rejected">Rejected</option>
                                </select>

                                <button
                                    onClick={() => updateStatus(application.id)}
                                >
                                    Update Status
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </div>
    );
}

export default ViewApplications;