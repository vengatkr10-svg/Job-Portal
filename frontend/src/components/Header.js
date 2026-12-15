import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
const navigate = useNavigate();

const handleLogout = () => {
    sessionStorage.removeItem('access');
    sessionStorage.removeItem('refresh');

    navigate('/login');
};

const isLoggedIn = sessionStorage.getItem('access');

return (
    <nav className="header">

        <a className="header-brand" href="/">
            Job Portal
        </a>

        <div className="header-links">

            <a href="/">Home</a>

            {isLoggedIn ? (
                <button onClick={handleLogout}>
                    Logout
                </button>
            ) : (
                <>
                    <a href="/login">Login</a>
                    <a href="/register">Register</a>
                </>
            )}

        </div>

    </nav>
);

}

export default Header;