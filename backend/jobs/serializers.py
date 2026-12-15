from rest_framework import serializers
from .models import Job, JobApplication


class JobSerializer(serializers.ModelSerializer):

    class Meta:
        model = Job
        fields = '__all__'
        read_only_fields = ['recruiter']


class JobApplicationSerializer(serializers.ModelSerializer):

    class Meta:
        model = JobApplication
        fields = ['id', 'job', 'applicant', 'status', 'applied_at']
        read_only_fields = ['applicant', 'status', 'applied_at']

class JobApplicationStatusSerializer(serializers.ModelSerializer):

    status = serializers.ChoiceField(
        choices=['Pending', 'Accepted', 'Rejected']
    )

    class Meta:
        model = JobApplication
        fields = ['status']