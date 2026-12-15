import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import JobSeekerRegister from './pages/JobSeekerRegister';
import RecruiterRegister from './pages/RecruiterRegister';
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import SearchJobs from './pages/SearchJobs';
import MyApplications from './pages/MyApplications';
import UploadResume from './pages/UploadResume';
import PostJob from './pages/PostJob';
import ManageJobs from './pages/ManageJobs';
import ViewApplications from './pages/ViewApplications';
import RecruitmentDashboard from './pages/RecruitmentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManageUsers from './pages/ManageUsers';
import AdminManageJobs from './pages/AdminManageJobs';
import MyProfile from './pages/MyProfile';
import CompanyProfile from './pages/CompanyProfile';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/jobseeker-register" element={<JobSeekerRegister />} />
                <Route path="/recruiter-register" element={<RecruiterRegister />} />
                <Route path="/jobseeker-dashboard" element={<JobSeekerDashboard />} />
                <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
                <Route path="/search-jobs" element={<SearchJobs />} />
                <Route path="/my-applications" element={<MyApplications />} />
                <Route path="/upload-resume" element={<UploadResume />} />
                <Route path="/post-job" element={<PostJob />} />
                <Route path="/manage-jobs" element={<ManageJobs />} />
                <Route path="/view-applications" element={<ViewApplications />} />
                <Route path="/recruitment-dashboard" element={<RecruitmentDashboard />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/manage-users" element={<ManageUsers />} />
                <Route path="/admin-manage-jobs" element={<AdminManageJobs />} />
                <Route path="/my-profile" element={<MyProfile />} />
                <Route path="/company-profile" element={<CompanyProfile />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;