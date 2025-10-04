from rest_framework import generics, permissions
from .models import CompanyProfile
from .serializers import CompanyProfileSerializer


class CompanyProfileView(generics.RetrieveUpdateAPIView):
    """
    Vue pour consulter et modifier le profil entreprise
    """
    serializer_class = CompanyProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        profile, created = CompanyProfile.objects.get_or_create(
            user=self.request.user
        )
        return profile


class CompanyOffersView(generics.ListAPIView):
    """
    Vue pour lister les offres de l'entreprise
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return self.request.user.missions.all()


class CompanyApplicationsView(generics.ListAPIView):
    """
    Vue pour lister les candidatures reçues
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # À implémenter selon la logique métier
        return []
