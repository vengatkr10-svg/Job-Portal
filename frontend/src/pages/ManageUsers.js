import { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/ManageUsers.css';

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            const accessToken = sessionStorage.getItem('access');

            if (!accessToken) {
                setMessage('Please Login First!');
                return;
            }

            try {
                setMessage('Loading Users...');

                const response = await fetch(
                    'http://127.0.0.1:8000/api/accounts/users/',
                    {
                        headers: {
                            'Authorization': `Bearer ${accessToken}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setUsers(data);
                    setMessage(
                        data.length === 0 ? 'No Users Found!' : ''
                    );
                } else {
                    setMessage('Unable to load users!');
                }
            } catch (error) {
                setMessage('Backend Server Connection Failed');
            }
        };

        fetchUsers();
    }, []);

    return (
        <div>
            <Header />

            <div className="manage-users-container">
                <h1>Manage Users</h1>
                <p className="manage-users-subtitle">
                    View all registered users in Job Portal.
                </p>

                <p className="manage-users-message">{message}</p>

                {users.length > 0 && (
                    <div className="users-table-container">
                        <table className="users-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`user-role ${user.role}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ManageUsers;