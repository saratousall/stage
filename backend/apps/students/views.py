from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import StudentProfile
from .serializers import StudentProfileSerializer


class StudentProfileView(generics.RetrieveUpdateAPIView):
    """
    Vue pour consulter et modifier le profil étudiant
    """
    serializer_class = StudentProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        profile, created = StudentProfile.objects.get_or_create(
            user=self.request.user
        )
        return profile


class StudentApplicationsView(generics.ListAPIView):
    """
    Vue pour lister les candidatures de l'étudiant
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return self.request.user.applications.all()


class StudentMissionsView(generics.ListAPIView):
    """
    Vue pour lister les missions de l'étudiant
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # À implémenter selon la logique métier
        return []
