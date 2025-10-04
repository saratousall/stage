from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import Mission, Application
from .serializers import MissionSerializer, ApplicationSerializer


class MissionListView(generics.ListCreateAPIView):
    """
    Vue pour lister et créer des missions
    """
    serializer_class = MissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Mission.objects.filter(status='published')
    
    def perform_create(self, serializer):
        serializer.save(company=self.request.user)


class MissionDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Vue pour consulter, modifier et supprimer une mission
    """
    serializer_class = MissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Mission.objects.all()


class MissionCreateView(generics.CreateAPIView):
    """
    Vue pour créer une nouvelle mission
    """
    serializer_class = MissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(company=self.request.user)


class MissionUpdateView(generics.UpdateAPIView):
    """
    Vue pour modifier une mission
    """
    serializer_class = MissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Mission.objects.filter(company=self.request.user)


class ApplicationCreateView(generics.CreateAPIView):
    """
    Vue pour postuler à une mission
    """
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class ApplicationListView(generics.ListAPIView):
    """
    Vue pour lister les candidatures
    """
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Application.objects.filter(student=self.request.user)
