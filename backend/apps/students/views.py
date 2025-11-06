from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from django.shortcuts import get_object_or_404
from .models import StudentProfile
from .serializers import StudentProfileSerializer
from apps.missions.models import Mission, Application
from apps.missions.serializers import MissionSerializer, ApplicationSerializer
from apps.evaluations.models import Evaluation
from apps.evaluations.serializers import EvaluationSerializer


class StudentProfileView(generics.RetrieveUpdateAPIView):
    """
    Vue pour consulter et modifier le profil étudiant
    """
    serializer_class = StudentProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        # Vérifier que l'utilisateur est un étudiant
        if not self.request.user.is_student:
            raise PermissionDenied("Seuls les étudiants peuvent accéder à ce profil.")
        
        profile, created = StudentProfile.objects.get_or_create(
            user=self.request.user
        )
        return profile


class StudentApplicationsView(generics.ListAPIView):
    """
    Vue pour lister les candidatures de l'étudiant
    """
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Vérifier que l'utilisateur est un étudiant
        if not self.request.user.is_student:
            raise PermissionDenied("Seuls les étudiants peuvent accéder à leurs candidatures.")
        
        return self.request.user.applications.all().select_related('mission', 'student')


class StudentMissionsView(generics.ListAPIView):
    """
    Vue pour lister les missions acceptées de l'étudiant
    """
    serializer_class = MissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Vérifier que l'utilisateur est un étudiant
        if not self.request.user.is_student:
            raise PermissionDenied("Seuls les étudiants peuvent accéder à leurs missions.")
        
        # Récupérer les missions où l'étudiant a une candidature acceptée
        accepted_applications = Application.objects.filter(
            student=self.request.user,
            status='accepted'
        ).select_related('mission')
        
        # Extraire les missions acceptées
        missions = [app.mission for app in accepted_applications]
        
        # Retourner un queryset de missions
        mission_ids = [mission.id for mission in missions]
        return Mission.objects.filter(id__in=mission_ids).select_related('company')


class StudentEvaluationsView(generics.ListAPIView):
    """
    Vue pour lister les évaluations reçues par l'étudiant
    """
    serializer_class = EvaluationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Vérifier que l'utilisateur est un étudiant
        if not self.request.user.is_student:
            raise PermissionDenied("Seuls les étudiants peuvent accéder à leurs évaluations.")
        
        return Evaluation.objects.filter(
            student=self.request.user
        ).select_related('mission', 'professor').order_by('-created_at')
