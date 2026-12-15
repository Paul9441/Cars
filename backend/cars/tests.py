from decimal import Decimal
from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from .models import Car


class CarAPITests(TestCase):
    """Tests for Car CRUD and filtering endpoints."""

    def setUp(self):
        self.client = APIClient()
        self.car = Car.objects.create(
            make='Toyota',
            model='Camry',
            year=2024,
            price=Decimal('28500.00'),
            mileage=1200,
            fuel_type=Car.FuelType.HYBRID,
            transmission=Car.Transmission.AUTOMATIC,
            color='Midnight Black',
            is_available=True,
        )

    def test_list_cars(self):
        response = self.client.get('/api/cars/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['make'], 'Toyota')

    def test_create_car(self):
        payload = {
            'make': 'Porsche',
            'model': '911 Carrera',
            'year': 2025,
            'price': '120100.00',
            'mileage': 50,
            'fuel_type': 'petrol',
            'transmission': 'automatic',
            'color': 'Guards Red',
            'is_available': True,
        }
        response = self.client.post('/api/cars/', payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Car.objects.count(), 2)

    def test_filter_cars_by_search_and_fuel(self):
        response = self.client.get('/api/cars/?search=Camry&fuel_type=hybrid')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

        multi_response = self.client.get('/api/cars/?fuel_type=electric,hybrid&is_available=true')
        self.assertEqual(multi_response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(multi_response.data), 1)

        empty_response = self.client.get('/api/cars/?fuel_type=electric')
        self.assertEqual(empty_response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(empty_response.data), 0)

    def test_health_check(self):
        url = reverse('health-check')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'ok')

    def test_register_user(self):
        payload = {
            'username': 'driver1',
            'email': 'driver1@example.com',
            'full_name': 'Alex Rivera',
            'password': 'StrongPassword123!',
        }
        response = self.client.post('/api/auth/register/', payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['username'], 'driver1')
        self.assertEqual(response.data['first_name'], 'Alex')
        self.assertNotIn('password', response.data)
