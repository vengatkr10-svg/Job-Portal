import { Link } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/Register.css';

function Register() {
    return (
        <div>
            <Header />

            <div className="register-container">
                <h2>Create Account</h2>

                <p>Choose your account type</p>

                <div className="register-options">
    <Link to="/jobseeker-register">
        <button>Job Seeker</button>
    </Link>

    <Link to="/recruiter-register">
        <button>Recruiter</button>
    </Link>
</div>
            </div>
        </div>
    );
}

export default Register;