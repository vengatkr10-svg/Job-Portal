import Header from '../components/Header';
import '../styles/JobSeekerDashboard.css';
import { Link } from 'react-router-dom';

function JobSeekerDashboard() {
    return (
        <div>
            <Header />

            <div className="seeker-dashboard">
                <h1>Job Seeker Dashboard</h1>

                <p>Welcome to your Job Portal account!</p>

                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>My Profile</h3>
                        <p>View and update your profile.</p>
                        <Link to="/my-profile">
    <button>View Profile</button>
</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>Search Jobs</h3>
                        <p>Find your dream job.</p>
                        <Link to="/search-jobs">
    <button>Search Jobs</button>
</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>My Applications</h3>
                        <p>Track your job applications.</p>
                        <Link to="/my-applications">
    <button>View Applications</button>
</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>Upload Resume</h3>
                        <p>Upload or update your resume.</p>
                        <Link to="/upload-resume">
    <button>Upload Resume</button>
</Link>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default JobSeekerDashboard;