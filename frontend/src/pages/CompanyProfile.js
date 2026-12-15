import { useEffect, useState } from 'react';
import Header from '../components/Header';
import '../styles/CompanyProfile.css';

function CompanyProfile() {
    const [profile, setProfile] = useState({
        company_name: '',
        company_website: '',
        company_description: '',
    });

    const [message, setMessage] = useState('');

    const token = sessionStorage.getItem('access');

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/accounts/company-profile/', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Profile loading failed');
                }
                return response.json();
            })
            .then(data => setProfile(data))
            .catch(() => setMessage('Company Profile Loading Failed'));
    }, [token]);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/accounts/company-profile/',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(profile),
                }
            );

            if (response.ok) {
                setMessage('Company Profile Updated Successfully!');
            } else {
                setMessage('Company Profile Update Failed!');
            }
        } catch (error) {
            setMessage('Backend Connection Failed!');
        }
    };

    return (
        <div>
            <Header />

            <div className="company-profile-container">
                <h1>Company Profile</h1>

                <p className="company-profile-subtitle">
                    Manage your company information.
                </p>

                <div className="company-profile-card">
                    <div className="company-profile-icon">
                        {profile.company_name
                            ? profile.company_name.charAt(0).toUpperCase()
                            : 'C'}
                    </div>

                    <h2>{profile.company_name || 'Your Company'}</h2>

                    <form onSubmit={handleUpdate}>
                        <div className="company-form-group">
                            <label>Company Name</label>
                            <input
                                type="text"
                                name="company_name"
                                value={profile.company_name}
                                onChange={handleChange}
                                placeholder="Enter company name"
                                required
                            />
                        </div>

                        <div className="company-form-group">
                            <label>Company Website</label>
                            <input
                                type="url"
                                name="company_website"
                                value={profile.company_website || ''}
                                onChange={handleChange}
                                placeholder="https://example.com"
                            />
                        </div>

                        <div className="company-form-group">
                            <label>Company Description</label>
                            <textarea
                                name="company_description"
                                value={profile.company_description || ''}
                                onChange={handleChange}
                                placeholder="Write about your company"
                                rows="5"
                            />
                        </div>

                        <button type="submit">
                            Update Company Profile
                        </button>
                    </form>

                    <p className="company-profile-message">{message}</p>
                </div>
            </div>
        </div>
    );
}

export default CompanyProfile;