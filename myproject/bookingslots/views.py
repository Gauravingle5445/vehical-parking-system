from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import Booking
from django.utils import timezone

class BookingSystemView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        # Always get all occupied slots for the Home page dropdown filtering
        occupied_slots = Booking.objects.filter(is_active=True).values_list('slot_number', flat=True)
        
        # Admin vs User History logic
        if request.user.is_staff:
            # Admin sees every booking in the system
            bookings = Booking.objects.all().order_by('-parked_at')
        else:
            # Regular user sees only their own
            bookings = Booking.objects.filter(user=request.user).order_by('-parked_at')
        
        # Include username in the response so Admin knows who booked it
        bookings_data = []
        for b in bookings:
            bookings_data.append({
                "id": b.id,
                "user_name": b.user.username,
                "owner_name": b.owner_name,
                "vehicle_number": b.vehicle_number,
                "vehicle_type": b.vehicle_type,
                "slot_number": b.slot_number,
                "parked_at": b.parked_at,
                "unparked_at": b.unparked_at,
                "is_active": b.is_active
            })

        return Response({
            "occupied_slots": list(occupied_slots),
            "my_bookings": bookings_data,
            "is_admin": request.user.is_staff
        })
    def post(self, request):
        # Create new booking
        slot = request.data.get('slot_number')
        if Booking.objects.filter(slot_number=slot, is_active=True).exists():
            return Response({"error": "Slot already taken"}, status=status.HTTP_400_BAD_REQUEST)
        
        Booking.objects.create(user=request.user, **request.data)
        return Response({"message": "Successfully Parked!"}, status=status.HTTP_201_CREATED)

    def patch(self, request, pk=None):
        try:
            # Admin can unpark any ID, User can only unpark their own
            if request.user.is_staff:
                booking = Booking.objects.get(pk=pk, is_active=True)
            else:
                booking = Booking.objects.get(pk=pk, user=request.user, is_active=True)
            
            booking.is_active = False
            booking.unparked_at = timezone.now()
            booking.save()
            
            return Response({"message": f"Slot {booking.slot_number} unparked successfully!"})
        except Booking.DoesNotExist:
            return Response({"error": "Booking not found or already unparked."}, status=status.HTTP_404_NOT_FOUND)