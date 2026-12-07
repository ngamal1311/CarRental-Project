from django.shortcuts import render

# Create your views here.

from .models import Car
from rest_framework import viewsets
from .serializers import CarSerializer
from django.http import JsonResponse


class CarViewSet(viewsets.ModelViewSet):
    queryset = Car.objects.all()
    serializer_class = CarSerializer
    
def Car_Types(request):
    types = []
    for v, l in Car.CarType.choices:
        types.append({"value": v, "label": l})
    return JsonResponse(types, safe=False)


