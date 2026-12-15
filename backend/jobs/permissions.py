from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsRecruiterOrReadOnly(BasePermission):

 def has_permission(self, request, view):
    if request.method in SAFE_METHODS:
        return True

    return (
        request.user.is_authenticated
        and request.user.role == 'recruiter'
    )

class IsJobSeeker(BasePermission):

 def has_permission(self, request, view):
    return (
        request.user.is_authenticated
        and request.user.role == 'jobseeker'
    )

class IsAdminRole(BasePermission):

 def has_permission(self, request, view):
    return (
        request.user.is_authenticated
        and (
            request.user.role == 'admin'
            or request.user.is_superuser
        )
    )