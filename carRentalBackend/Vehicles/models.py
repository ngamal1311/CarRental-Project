from django.db import models

from django.db import models


class Equipment(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


class Car(models.Model):
    class CarType(models.TextChoices):
        SEDAN = "sedan", "Sedan" # for backend, for user
        CABRIOLET = "cabriolet", "Cabriolet"
        PICKUP = "pickup", "Pickup"
        SUV = "suv", "SUV"
        MINIVAN = "minivan", "Minivan"
        SPORT = "sport", "Sport"

    class Transmission(models.TextChoices):
        AUTOMATIC = "automatic", "Automatic"
        MANUAL = "manual", "Manual"

    class FuelType(models.TextChoices):
        PETROL = "petrol", "Petrol"
        DIESEL = "diesel", "Diesel"
        ELECTRIC = "electric", "Electric"
        HYBRID = "hybrid", "Hybrid"

    class Status(models.TextChoices):
        AVAILABLE = "available", "Available"
        RENTED = "rented", "Rented"
        MAINTENANCE = "maintenance", "Maintenance"
        INACTIVE = "inactive", "Inactive"

    brand = models.CharField(max_length=50)                    
    model_name = models.CharField(max_length=50)               
    year = models.PositiveSmallIntegerField()
    car_type = models.CharField(max_length=20, choices=CarType.choices)
    price_per_day = models.DecimalField(max_digits=8, decimal_places=2)
    image = models.ImageField(upload_to="cars/")               

    transmission = models.CharField(max_length=20, choices=Transmission.choices)
    fuel_type = models.CharField(max_length=20, choices=FuelType.choices)
    doors = models.PositiveSmallIntegerField(default=4)
    seats = models.PositiveSmallIntegerField(default=5)
    has_ac = models.BooleanField(default=True)
    distance = models.PositiveIntegerField(default=500, help_text="km per day")

    equipment = models.ManyToManyField(Equipment, blank=True, related_name="cars")

    description = models.TextField(blank=True)
    plate_number = models.CharField(max_length=20, unique=True)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.AVAILABLE
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.brand} {self.model_name} ({self.year})"
