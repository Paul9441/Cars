from rest_framework import serializers
from .models import Car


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
