import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/JobSeekerRegister.css';

function JobSeekerRegister() {

    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/accounts/register/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        username: username,
                        email: email,
                        password: password,
                    }),
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage('Registration Successful!');

                setTimeout(() => {
                    navigate('/login');
                }, 1500);

            } else {
                setMessage(
                    JSON.stringify(data)
                );
            }

        } catch (error) {
            setMessage('Backend Server Connection Failed');
        }
    };

    return (
        <div>
            <Header />

            <div className="seeker-register-container">

                <h2>Job Seeker Registration</h2>

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

                <p>{message}</p>

            </div>
        </div>
    );
}

export default JobSeekerRegister;