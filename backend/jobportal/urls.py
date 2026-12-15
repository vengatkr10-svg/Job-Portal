from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/accounts/', include('accounts.urls')),
    path('api/jobs/', include('jobs.urls')),

    # JWT Login
    path('api/token/', TokenObtainPairView.as_view()),

    # JWT Refresh
    path('api/token/refresh/', TokenRefreshView.as_view()),
]