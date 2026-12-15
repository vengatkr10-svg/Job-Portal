import { useState } from 'react';
import Header from '../components/Header';
import '../styles/UploadResume.css';

function UploadResume() {

    const [resume, setResume] = useState(null);
    const [message, setMessage] = useState('');

    const handleUpload = async () => {

        const accessToken = sessionStorage.getItem('access');

        if (!accessToken) {
            setMessage('Please Login First!');
            return;
        }

        if (!resume) {
            setMessage('Please Select a PDF Resume!');
            return;
        }

        const formData = new FormData();
        formData.append('resume', resume);

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/accounts/resume-upload/',
                {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage('Resume Uploaded Successfully!');
            } else {
                setMessage(JSON.stringify(data));
            }

        } catch (error) {
            setMessage('Backend Server Connection Failed');
        }
    };

    return (
        <div>
            <Header />

            <div className="upload-resume-container">

                <div className="upload-resume-card">

                    <div className="upload-resume-icon">
                        📄
                    </div>

                    <h1>Upload Resume</h1>

                    <p className="upload-resume-subtitle">
                        Upload your resume to apply for your dream job.
                    </p>

                    <div className="resume-file-section">

                        <label htmlFor="resume-file">
                            Select Your Resume (PDF)
                        </label>

                        <input
                            id="resume-file"
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                setResume(e.target.files[0] || null);
                                setMessage('');
                            }}
                        />

                        {resume && (
                            <p className="selected-resume">
                                Selected File: {resume.name}
                            </p>
                        )}

                    </div>

                    <button
                        className="upload-resume-button"
                        onClick={handleUpload}
                    >
                        Upload Resume
                    </button>

                    {message && (
                        <p className="upload-resume-message">
                            {message}
                        </p>
                    )}

                    <p className="resume-note">
                        Accepted format: PDF
                    </p>

                </div>

            </div>
        </div>
    );
}

export default UploadResume;