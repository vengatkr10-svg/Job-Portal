from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Job, JobApplication
from .serializers import JobSerializer, JobApplicationSerializer, JobApplicationStatusSerializer
from rest_framework.permissions import IsAuthenticated
from .permissions import IsRecruiterOrReadOnly, IsJobSeeker, IsAdminRole



class JobListView(generics.ListCreateAPIView):
    serializer_class = JobSerializer
    permission_classes = [IsRecruiterOrReadOnly]

    def get_queryset(self):
        jobs = Job.objects.all()

        title = self.request.query_params.get('title')
        location = self.request.query_params.get('location')
        job_type = self.request.query_params.get('job_type')

        if title:
            jobs = jobs.filter(title__icontains=title)

        if location:
            jobs = jobs.filter(location__icontains=location)

        if job_type:
            jobs = jobs.filter(job_type__icontains=job_type)

        return jobs

    def perform_create(self, serializer):
        serializer.save(recruiter=self.request.user)

class ManageJobsView(generics.ListAPIView):

    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Job.objects.filter(
            recruiter=self.request.user
        )

class AdminManageJobsView(generics.ListAPIView):

    queryset = Job.objects.all()
    serializer_class = JobSerializer
    permission_classes = [IsAdminRole]

class JobApplicationListView(generics.ListAPIView):

    serializer_class = JobApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        user = self.request.user

        if user.role == 'jobseeker':
            return JobApplication.objects.filter(
                applicant=user
            )

        elif user.role == 'recruiter':
            return JobApplication.objects.filter(
                job__recruiter=user
            )

        elif user.role == 'admin' or user.is_superuser:
            return JobApplication.objects.all()

        return JobApplication.objects.none()

class JobApplicationCreateView(generics.CreateAPIView):

    serializer_class = JobApplicationSerializer
    permission_classes = [IsJobSeeker]

    def perform_create(self, serializer):
        serializer.save(applicant=self.request.user)

class JobApplicationStatusUpdateView(generics.UpdateAPIView):

    serializer_class = JobApplicationStatusSerializer
    permission_classes = [IsRecruiterOrReadOnly]

    def get_queryset(self):
        return JobApplication.objects.filter(
            job__recruiter=self.request.user
        )

class RecruitmentDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        if user.role == 'recruiter':
            jobs = Job.objects.filter(recruiter=user)
            applications = JobApplication.objects.filter(job__recruiter=user)

        elif user.role == 'admin' or user.is_superuser:
            jobs = Job.objects.all()
            applications = JobApplication.objects.all()

        else:
            return Response(
                {'detail': 'Only recruiters and admins can access the dashboard.'},
                status=403
            )

        return Response({
            'total_jobs': jobs.count(),
            'total_applications': applications.count(),
            'pending_applications': applications.filter(status='Pending').count(),
            'accepted_applications': applications.filter(status='Accepted').count(),
            'rejected_applications': applications.filter(status='Rejected').count(),
        })