from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class Booking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    owner_name = models.CharField(max_length=100)
    vehicle_type = models.CharField(max_length=20)
    vehicle_number = models.CharField(max_length=20)
    slot_number = models.CharField(max_length=5)
    parked_at = models.DateTimeField(auto_now_add=True)
    unparked_at = models.DateTimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True) # True = Parked, False = Unparked