import { useEffect, useState } from 'react';
import Header from '../components/Header';
import '../styles/MyProfile.css';

function MyProfile() {
    const [user, setUser] = useState(null);

    const [profile, setProfile] = useState({
        phone: '',
        address: '',
        skills: '',
    });

    const [message, setMessage] = useState('');

    const token = sessionStorage.getItem('access');

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/accounts/current-user/', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load user');
                }
                return response.json();
            })
            .then(data => setUser(data))
            .catch(() => setMessage('User details loading failed'));

        fetch('http://127.0.0.1:8000/api/accounts/jobseekers/', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load profile');
                }
                return response.json();
            })
            .then(data => {
                setProfile({
                    phone: data.phone || '',
                    address: data.address || '',
                    skills: data.skills || '',
                });
            })
            .catch(() => setMessage('Profile loading failed'));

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
                'http://127.0.0.1:8000/api/accounts/jobseekers/',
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
                setMessage('Profile Updated Successfully!');
            } else {
                setMessage('Profile Update Failed!');
            }
        } catch (error) {
            setMessage('Backend Connection Failed!');
        }
    };

    return (
        <div>
            <Header />

            <div className="my-profile-container">
                <h1>My Profile</h1>
                <p className="profile-subtitle">
                    View and update your personal information.
                </p>

                {user && (
                    <div className="profile-user-card">
                        <div className="profile-avatar">
                            {user.username.charAt(0).toUpperCase()}
                        </div>

                        <h2>{user.username}</h2>

                        <div className="profile-user-details">
                            <p><strong>User ID:</strong> {user.id}</p>
                            <p><strong>Username:</strong> {user.username}</p>
                            <p><strong>Account Type:</strong> {user.role}</p>
                        </div>
                    </div>
                )}

                <div className="profile-form-card">
                    <h2>Personal Information</h2>

                    <form onSubmit={handleUpdate}>
                        <div className="profile-form-group">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                value={profile.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                            />
                        </div>

                        <div className="profile-form-group">
                            <label>Address</label>
                            <textarea
                                name="address"
                                value={profile.address}
                                onChange={handleChange}
                                placeholder="Enter your address"
                                rows="3"
                            />
                        </div>

                        <div className="profile-form-group">
                            <label>Skills</label>
                            <textarea
                                name="skills"
                                value={profile.skills}
                                onChange={handleChange}
                                placeholder="Enter your skills"
                                rows="3"
                            />
                        </div>

                        <button type="submit">
                            Update Profile
                        </button>
                    </form>

                    <p className="profile-message">{message}</p>
                </div>
            </div>
        </div>
    );
}

export default MyProfile;