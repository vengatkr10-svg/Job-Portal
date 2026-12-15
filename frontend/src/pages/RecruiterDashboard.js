import Header from '../components/Header';
import '../styles/RecruiterDashboard.css';
import { Link } from 'react-router-dom';

function RecruiterDashboard() {
    return (
        <div>
            <Header />

            <div className="recruiter-dashboard">
                <h1>Recruiter Dashboard</h1>

                <p>Welcome to your Recruitment Management Portal!</p>

                <div className="recruiter-dashboard-cards">

                    <div className="recruiter-card">
                        <h3>Company Profile</h3>
                        <p>View and update company details.</p>
                        <Link to="/company-profile">
    <button>View Profile</button>
</Link>
                    </div>

                    <div className="recruiter-card">
                        <h3>Post Jobs</h3>
                        <p>Create new job opportunities.</p>
                        <Link to="/post-job">
    <button>Post Job</button>
</Link>
                    </div>

                    <div className="recruiter-card">
                        <h3>Manage Jobs</h3>
                        <p>View and manage posted jobs.</p>
                        <Link to="/manage-jobs">
    <button>Manage Jobs</button>
</Link>
                    </div>

                    <div className="recruiter-card">
                        <h3>View Applications</h3>
                        <p>Check applications from job seekers.</p>
                       <Link to="/view-applications">
    <button>View Applications</button>
</Link>
                    </div>

                    <div className="recruiter-card">
                        <h3>Recruitment Dashboard</h3>
                        <p>View recruitment statistics.</p>
                        <Link to="/recruitment-dashboard">
    <button>View Dashboard</button>
</Link>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default RecruiterDashboard;