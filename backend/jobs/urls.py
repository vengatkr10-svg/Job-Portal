from django.urls import path
from .views import JobListView, JobApplicationListView, JobApplicationCreateView, JobApplicationStatusUpdateView, RecruitmentDashboardView, ManageJobsView, AdminManageJobsView

urlpatterns = [
    path('jobs/', JobListView.as_view()),
    path('applications/', JobApplicationListView.as_view()),
    path('apply/', JobApplicationCreateView.as_view()),
    path('applications/<int:pk>/status/', JobApplicationStatusUpdateView.as_view()),
    path('dashboard/', RecruitmentDashboardView.as_view()),
    path('manage-jobs/', ManageJobsView.as_view()),
    path('admin-manage-jobs/', AdminManageJobsView.as_view()),
]