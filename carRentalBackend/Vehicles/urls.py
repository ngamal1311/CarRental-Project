from django.urls import path, include
from .views import CarViewSet, Car_Types
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('cars', CarViewSet, basename='car')

urlpatterns = [
    path('api/', include(router.urls)),
    path('car_types', Car_Types, name='types')
]
