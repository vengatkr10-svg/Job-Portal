import { useState } from 'react';
import Header from '../components/Header';
import '../styles/PostJob.css';

function PostJob() {

    const [title, setTitle] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [location, setLocation] = useState('');
    const [jobType, setJobType] = useState('');
    const [salary, setSalary] = useState('');
    const [description, setDescription] = useState('');
    const [message, setMessage] = useState('');

    const handlePostJob = async (e) => {
        e.preventDefault();

        const accessToken = sessionStorage.getItem('access');

        if (!accessToken) {
            setMessage('Please Login First!');
            return;
        }

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/jobs/jobs/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({
                        title: title,
                        company_name: companyName,
                        location: location,
                        job_type: jobType,
                        salary: salary,
                        description: description
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage('Job Posted Successfully!');

                setTitle('');
                setCompanyName('');
                setLocation('');
                setJobType('');
                setSalary('');
                setDescription('');
            } else {
                setMessage(JSON.stringify(data));
            }

        } catch (error) {
            setMessage('Backend Server Connection Failed');
        }
    };

    return (
        <div>
            <Header />

            <div className="post-job-container">

                <div className="post-job-card">

                    <div className="post-job-heading">
                        <h1>Post a Job</h1>
                        <p>Find the right candidate for your company</p>
                    </div>

                    <form onSubmit={handlePostJob} className="post-job-form">

                        <div className="post-job-field">
                            <label>Job Title</label>
                            <input
                                type="text"
                                placeholder="Enter job title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="post-job-field">
                            <label>Company Name</label>
                            <input
                                type="text"
                                placeholder="Enter company name"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="post-job-field">
                            <label>Location</label>
                            <input
                                type="text"
                                placeholder="Enter job location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            />
                        </div>

                        <div className="post-job-field">
                            <label>Job Type</label>
                            <input
                                type="text"
                                placeholder="Example: Full Time"
                                value={jobType}
                                onChange={(e) => setJobType(e.target.value)}
                                required
                            />
                        </div>

                        <div className="post-job-field">
                            <label>Salary</label>
                            <input
                                type="text"
                                placeholder="Enter salary"
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                            />
                        </div>

                        <div className="post-job-field">
                            <label>Job Description</label>
                            <textarea
                                placeholder="Describe the job responsibilities and requirements"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="post-job-button">
                            Post Job
                        </button>

                    </form>

                    {message && (
                        <p className="post-job-message">{message}</p>
                    )}

                </div>

            </div>
        </div>
    );
}

export default PostJob;