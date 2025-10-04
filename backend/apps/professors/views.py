from rest_framework import generics, permissions
from .models import ProfessorProfile
from .serializers import ProfessorProfileSerializer


class ProfessorProfileView(generics.RetrieveUpdateAPIView):
    """
    Vue pour consulter et modifier le profil professeur
    """
    serializer_class = ProfessorProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        profile, created = ProfessorProfile.objects.get_or_create(
            user=self.request.user
        )
        return profile


class ProfessorStudentsView(generics.ListAPIView):
    """
    Vue pour lister les étudiants supervisés
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # À implémenter selon la logique métier
        return []


class ProfessorMissionsView(generics.ListAPIView):
    """
    Vue pour lister les missions du professeur
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # À implémenter selon la logique métier
        return []
