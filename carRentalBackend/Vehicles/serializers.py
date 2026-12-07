from .models import Car
from rest_framework import serializers

class CarSerializer(serializers.ModelSerializer):
    equipment = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name",
    )
    class Meta:
        model = Car
        fields = '__all__'
