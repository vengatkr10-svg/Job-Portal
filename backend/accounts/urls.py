from django.urls import path

from .views import (
    UserListView,
    JobSeekerProfileView,
    RecruiterProfileView,
    JobSeekerRegistrationView,
    RecruiterRegistrationView,
    ResumeUploadView,
    CurrentUserView,
    RecruiterCompanyProfileView,
)

urlpatterns = [
    path('users/', UserListView.as_view()),
    path('jobseekers/', JobSeekerProfileView.as_view()),
    path('recruiters/', RecruiterProfileView.as_view()),
    path('register/', JobSeekerRegistrationView.as_view()),
    path('recruiter-register/', RecruiterRegistrationView.as_view()),
    path('resume-upload/', ResumeUploadView.as_view()),
    path('current-user/', CurrentUserView.as_view()),
    path('my-profile/', JobSeekerProfileView.as_view()),
    path('company-profile/', RecruiterCompanyProfileView.as_view()),
]