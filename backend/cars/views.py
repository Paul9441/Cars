from django.db import DatabaseError, connection
from django.db.models import Q
from rest_framework import status, viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Car
from .serializers import CarSerializer, RegisterSerializer


@api_view(['POST'])
def register_user(request):
    """Register a new user account."""
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()
    return Response(RegisterSerializer(user).data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def health_check(request):
    """Verify API availability and PostgreSQL database connectivity."""
    try:
        with connection.cursor() as cursor:
            cursor.execute('SELECT 1')
        return Response(
            {
                'status': 'ok',
                'database': connection.vendor,
            }
        )
    except DatabaseError as exc:
        return Response(
            {
                'status': 'error',
                'database': connection.vendor,
                'detail': str(exc),
            },
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )


class CarViewSet(viewsets.ModelViewSet):
    """CRUD API viewset for Car inventory with optional filtering."""

    serializer_class = CarSerializer

    def get_queryset(self):
        queryset = Car.objects.all()
        search = self.request.query_params.get('search', '').strip()
        fuel_type = self.request.query_params.get('fuel_type', '').strip()
        is_available = self.request.query_params.get('is_available', '').strip().lower()

        if search:
            queryset = queryset.filter(
                Q(make__icontains=search)
                | Q(model__icontains=search)
                | Q(color__icontains=search)
            )
        if fuel_type:
            fuel_types = [item.strip() for item in fuel_type.split(',') if item.strip()]
            queryset = queryset.filter(fuel_type__in=fuel_types)
        if is_available in ('true', 'false'):
            queryset = queryset.filter(is_available=(is_available == 'true'))

        return queryset
