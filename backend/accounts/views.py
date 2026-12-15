from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated, BasePermission
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404

from .models import User, JobSeekerProfile, RecruiterProfile

from .serializers import (
    UserSerializer,
    JobSeekerProfileSerializer,
    RecruiterProfileSerializer,
    JobSeekerRegistrationSerializer,
    RecruiterRegistrationSerializer
)


# Admin Permission
class IsAdminRole(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and (
                request.user.role == 'admin'
                or request.user.is_superuser
            )
        )


# Manage Users
class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAdminRole]


# Job Seeker Profile
class JobSeekerProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = get_object_or_404(
            JobSeekerProfile,
            user=request.user
        )

        serializer = JobSeekerProfileSerializer(profile)
        return Response(serializer.data)

    def put(self, request):
        profile = get_object_or_404(
            JobSeekerProfile,
            user=request.user
        )

        serializer = JobSeekerProfileSerializer(
            profile,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)


# Recruiter Profiles
class RecruiterProfileView(generics.ListAPIView):
    queryset = RecruiterProfile.objects.all()
    serializer_class = RecruiterProfileSerializer

# Recruiter Company Profile
class RecruiterCompanyProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'recruiter':
            return Response(
                {'error': 'Recruiter access only'},
                status=403
            )

        profile = get_object_or_404(
            RecruiterProfile,
            user=request.user
        )

        serializer = RecruiterProfileSerializer(profile)
        return Response(serializer.data)

    def put(self, request):
        if request.user.role != 'recruiter':
            return Response(
                {'error': 'Recruiter access only'},
                status=403
            )

        profile = get_object_or_404(
            RecruiterProfile,
            user=request.user
        )

        serializer = RecruiterProfileSerializer(
            profile,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)


# Job Seeker Registration
class JobSeekerRegistrationView(generics.CreateAPIView):
    serializer_class = JobSeekerRegistrationSerializer
    permission_classes = [AllowAny]


# Recruiter Registration
class RecruiterRegistrationView(generics.CreateAPIView):
    serializer_class = RecruiterRegistrationSerializer
    permission_classes = [AllowAny]


# Resume Upload
class ResumeUploadView(generics.RetrieveUpdateAPIView):
    serializer_class = JobSeekerProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return get_object_or_404(
            JobSeekerProfile,
            user=self.request.user
        )


# Current Logged-in User
class CurrentUserView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            'id': request.user.id,
            'username': request.user.username,
            'role': request.user.role,
        })