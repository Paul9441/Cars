from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import CarViewSet, health_check, register_user

router = DefaultRouter()
router.register(r'cars', CarViewSet, basename='car')

urlpatterns = [
    path('health/', health_check, name='health-check'),
    path('auth/register/', register_user, name='register-user'),
    path('', include(router.urls)),
]

