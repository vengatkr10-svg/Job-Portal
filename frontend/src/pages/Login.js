import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import '../styles/Login.css';

function Login() {
const navigate = useNavigate();

const [role, setRole] = useState('');
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [message, setMessage] = useState('');

const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(
            'http://127.0.0.1:8000/api/token/',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                }),
            }
        );

        const data = await response.json();

        if (response.ok) {

            const accessToken = data.access;

            sessionStorage.setItem('access', data.access);
            sessionStorage.setItem('refresh', data.refresh);

            const userResponse = await fetch(
                'http://127.0.0.1:8000/api/accounts/current-user/',
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                    },
                }
            );

            const userData = await userResponse.json();

            if (userResponse.ok && userData.role === role) {

                setMessage('Login Successful!');

                if (userData.role === 'jobseeker') {
                    navigate('/jobseeker-dashboard');
                }
                else if (userData.role === 'recruiter') {
                    navigate('/recruiter-dashboard');
                }
                else if (userData.role === 'admin') {
                    navigate('/admin-dashboard');
                }

            } else {
                sessionStorage.removeItem('access');
                sessionStorage.removeItem('refresh');

                setMessage('Account Type Does Not Match!');
            }

        } else {
            setMessage('Invalid Username or Password');
        }

    } catch (error) {
        setMessage('Backend Server Connection Failed');
    }
};

return (
    <div>
        <Header />

        <div className="login-container">
            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                >
                    <option value="">Select Account Type</option>
                    <option value="jobseeker">Job Seeker</option>
                    <option value="recruiter">Recruiter</option>
                    <option value="admin">Admin</option>
                </select>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

            </form>

            <p>{message}</p>
        </div>
    </div>
);

}

export default Login;