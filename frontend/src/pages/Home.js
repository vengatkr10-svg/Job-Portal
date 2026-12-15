import Header from '../components/Header';
import '../styles/Home.css';

function Home() {
    return (
        <div>
            <Header />

            <div className="home-container">
                <h1>Find Your Dream Job</h1>

                <p>Discover thousands of job opportunities</p>

                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Job title or keywords"
                    />

                    <input
                        type="text"
                        placeholder="Location"
                    />

                    <button>Search</button>
                </div>
                <div className="home-description">

    <h2>Why Choose Our Job Portal?</h2>

    <p>
        Find jobs, connect with recruiters and build your career.
        Explore thousands of job opportunities in one place.
    </p>

</div>
            </div>
        </div>
    );
}

export default Home;