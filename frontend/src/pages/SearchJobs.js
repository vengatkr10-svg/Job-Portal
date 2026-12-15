import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/SearchJobs.css';

function SearchJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [message, setMessage] = useState('');

    const fetchJobs = async (searchTitle = '', searchLocation = '') => {
        try {
            setMessage('Loading jobs...');

            const params = new URLSearchParams();

            if (searchTitle) {
                params.append('title', searchTitle);
            }

            if (searchLocation) {
                params.append('location', searchLocation);
            }

            const response = await fetch(
                `http://127.0.0.1:8000/api/jobs/jobs/?${params.toString()}`
            );

            const data = await response.json();

            if (response.ok) {
                setJobs(data);
                setMessage(data.length === 0 ? 'No Jobs Found!' : '');
            } else {
                setMessage('Unable to load jobs!');
            }
        } catch (error) {
            setMessage('Backend Server Connection Failed');
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(title, location);
    };

    const handleApply = async (jobId) => {
        const accessToken = sessionStorage.getItem('access');

        if (!accessToken) {
            alert('Please Login First!');
            navigate('/login');
            return;
        }

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/jobs/apply/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({
                        job: jobId
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert('Job Applied Successfully!');
            } else if (response.status === 401) {
                alert('Please Login Again!');
                navigate('/login');
            } else {
                alert(JSON.stringify(data));
            }
        } catch (error) {
            alert('Backend Server Connection Failed');
        }
    };

    return (
        <div>
            <Header />

            <div className="search-jobs-container">

                <div className="search-jobs-hero">
                    <h1>Find Your Dream Job</h1>
                    <p>Discover opportunities that match your skills and career goals.</p>

                    <form className="job-search-form" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Job Title or Keywords"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />

                        <button type="submit">Search Jobs</button>
                    </form>
                </div>

                <div className="available-jobs-section">
                    <h2>Available Jobs</h2>

                    <p className="search-jobs-message">{message}</p>

                    <div className="search-jobs-grid">
                        {jobs.map((job) => (
                            <div key={job.id} className="job-card">
                                <h3>{job.title}</h3>

                                <p><strong>Company:</strong> {job.company_name}</p>
                                <p><strong>Location:</strong> {job.location}</p>
                                <p><strong>Job Type:</strong> {job.job_type}</p>
                                <p><strong>Salary:</strong> {job.salary || 'Not Specified'}</p>

                                <div className="job-description">
                                    {job.description}
                                </div>

                                <button onClick={() => handleApply(job.id)}>
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default SearchJobs;