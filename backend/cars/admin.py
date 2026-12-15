from django.contrib import admin

from .models import Car


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ('make', 'model', 'year', 'price', 'fuel_type', 'is_available')
    list_filter = ('fuel_type', 'transmission', 'is_available', 'year')
    search_fields = ('make', 'model', 'color')
