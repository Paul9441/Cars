from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import Car

User = get_user_model()


class CarSerializer(serializers.ModelSerializer):
    """Serializer for Car inventory items."""

    class Meta:
        model = Car
        fields = [
            'id',
            'make',
            'model',
            'year',
            'price',
            'mileage',
            'fuel_type',
            'transmission',
            'color',
            'description',
            'is_available',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_price(self, value):
        if value <= 0:
            raise serializers.ValidationError('Price must be greater than zero.')
        return value


class RegisterSerializer(serializers.ModelSerializer):
    """Serializer for creating a new user account."""

    full_name = serializers.CharField(
        max_length=150, required=False, allow_blank=True, write_only=True
    )
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'full_name', 'first_name', 'last_name', 'password']
        read_only_fields = ['id', 'first_name', 'last_name']

    def validate_email(self, value):
        email = value.strip().lower()
        if not email:
            raise serializers.ValidationError('Email is required.')
        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError('A user with this email already exists.')
        return email

    def validate_password(self, value):
        validate_password(value)
        return value

    def create(self, validated_data):
        full_name = validated_data.pop('full_name', '').strip()
        first_name, _, last_name = full_name.partition(' ')
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=first_name,
            last_name=last_name,
        )
